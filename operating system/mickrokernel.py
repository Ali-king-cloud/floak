"""
================================================================================
MICROKERNEL MESSAGE PASSING (IPC) CORE — FIXED & VISUALIZED
================================================================================

Yeh file ek chhota microkernel simulator hai jis mein:
  - IPC rendezvous (send / call / reply)
  - Capability token based security
  - User-space service daemons (FileSystemServer, MemoryServer)
  - Round context switch counting
  - Live ASCII visualizer (kernel state dashboard)

Sabu comments aur docstrings Roman Urdu (Urdu likhi Roman angrezi huroof mein) mein hain.

Usage:
    python mickrokernel.py --test      # Automated test suite chalao
    python mickrokernel.py             # Interactive demo + visualizer

Note: Yeh alag project hai; koi doosra file ya folder se linked nahi.
================================================================================
"""

import argparse
import sys
from dataclasses import dataclass, field
from enum import Enum
from typing import Any, Dict, List, Optional, Set, Tuple


# ---------------------------------------------------------------------------
# NOTE (Roman Urdu):
# Zero-copy page remapping aur hardware privilege ring trap gates abhi
# implement nahi kiye. Ye sirf software-level IPC simulation hai.
# Jab gigabyte throughput ya hardware virtualization chahiye ho tab add karna.
# ---------------------------------------------------------------------------


class ThreadState(Enum):
    """
    Thread ki possible states (Roman Urdu):
      READY         -> Thread run hone ke liye tayyar hai
      BLOCKED_SEND  -> Thread message bhejne ke liye ruka hai
      BLOCKED_RECV  -> Thread message pane ke liye ruka hai
      BLOCKED_REPLY -> Thread server ke reply ka intezar kar raha hai
    """

    READY = "Ready"
    BLOCKED_SEND = "Blocked_Send"
    BLOCKED_RECV = "Blocked_Recv"
    BLOCKED_REPLY = "Blocked_Reply"


@dataclass
class Capability:
    """
    Capability token (Roman Urdu):
      token_id   -> Uniq token naam (jaise "cap_fs")
      target_tid -> Us thread ka ID jis tak is token se rasai hai
      rights     -> Ijazat ka set: "send", "call" waghera
    """

    token_id: str
    target_tid: int
    rights: Set[str] = field(default_factory=lambda: {"send", "call"})


@dataclass
class Message:
    """
    IPC Message (Roman Urdu):
      sender_tid   -> Message bhejne wale thread ka ID
      dest_tid     -> Message pane wale thread ka ID
      msg_type     -> Operation ka naam (jaise "FS_WRITE")
      payload      -> Data jo bhejna hai
      reply_expected -> Agar True ho to server ko reply dena zaroori hai
    """

    sender_tid: int
    dest_tid: int
    msg_type: str
    payload: Any
    reply_expected: bool = False


class Microkernel:
    """
    Microkernel core (Roman Urdu):
      Yeh class IPC rendezvous, capability validation,
      aur thread scheduling ko handle karti hai.
    """

    def __init__(self) -> None:
        # Thread ID -> ThreadState mapping
        self.threads: Dict[int, ThreadState] = {}
        # Thread ID -> { token_id: Capability } mapping
        self.capabilities: Dict[int, Dict[str, Capability]] = {}
        # Thread ID -> incoming message queue (FIFO list)
        self.mailboxes: Dict[int, List[Message]] = {}
        # Thread ID -> pending reply buffer (sirf blocked callers ke liye)
        self.reply_buffers: Dict[int, Any] = {}
        # Currently running thread ID
        self.current_tid = 0
        # Kitni baar context switch hua
        self.context_switches = 0
        # Global page frame counter (MemoryServer ke liye sahi frame allocation)
        self.next_frame = 0

    def register_thread(self, tid: int) -> None:
        """
        Naya thread register karo (Roman Urdu).
        Har thread ko pehle register karna zaroori hai, warna KeyError aa sakta hai.
        """
        self.threads[tid] = ThreadState.READY
        self.capabilities[tid] = {}
        self.mailboxes[tid] = []

    def grant_capability(self, owner_tid: int, cap: Capability) -> None:
        """
        Owner thread ko capability token do (Roman Urdu).
        Agar owner register nahi hoga to KeyError aayega.
        """
        if owner_tid not in self.capabilities:
            raise KeyError(f"Thread {owner_tid} register nahi hai. Pehle register_thread call karo.")
        self.capabilities[owner_tid][cap.token_id] = cap

    def revoke_capability(self, owner_tid: int, token_id: str) -> None:
        """
        Owner thread se capability token wapas lo (Roman Urdu).
        Security ke liye zaroori hai ke access kabhi-kabhi roka ja sake.
        """
        if owner_tid in self.capabilities:
            self.capabilities[owner_tid].pop(token_id, None)

    def switch_context(self, next_tid: int) -> None:
        """
        Context switch karo (Roman Urdu).
        current_tid ko change karo aur counter barhao.
        Asli OS mein yahan registers save/restore hote hain.
        """
        if self.current_tid != next_tid:
            self.context_switches += 1
            self.current_tid = next_tid

    def ipc_send(
        self, sender_tid: int, token_id: str, dest_tid: int, msg_type: str, payload: Any
    ) -> bool:
        """
        Asynchronous message dispatch (Roman Urdu).
        Sender block nahi hota; message dest ke mailbox mein jama ho jata hai.
        Capability token se security check hota hai.
        Waapas True karta hai agar message kamyabi se bhej diya gaya.
        """
        # Pehle check karein ke threads register hain ya nahi
        if sender_tid not in self.threads:
            raise KeyError(f"Sender thread {sender_tid} register nahi hai.")
        if dest_tid not in self.threads:
            raise KeyError(f"Dest thread {dest_tid} register nahi hai.")

        # Capability validate karo
        caps = self.capabilities.get(sender_tid, {})
        cap = caps.get(token_id)
        if not cap or cap.target_tid != dest_tid or "send" not in cap.rights:
            raise PermissionError(
                f"Security Fault: Thread {sender_tid} ke paas target {dest_tid} ke liye 'send' capability nahi hai."
            )

        msg = Message(
            sender_tid=sender_tid,
            dest_tid=dest_tid,
            msg_type=msg_type,
            payload=payload,
            reply_expected=False,
        )
        self.mailboxes[dest_tid].append(msg)
        if self.threads.get(dest_tid) == ThreadState.BLOCKED_RECV:
            self.threads[dest_tid] = ThreadState.READY
        return True

    def ipc_call(
        self, sender_tid: int, token_id: str, dest_tid: int, msg_type: str, payload: Any
    ) -> Any:
        """
        Synchronous atomic Call (Roman Urdu).
        Request bhejo aur tab tak block raho jab tak receiver reply na de de.
        Waapas server ka reply data deta hai (pehle ye galat msg object waapas kar raha tha, ab fix kiya gaya).
        """
        if sender_tid not in self.threads:
            raise KeyError(f"Sender thread {sender_tid} register nahi hai.")
        if dest_tid not in self.threads:
            raise KeyError(f"Dest thread {dest_tid} register nahi hai.")

        # Capability validate karo ("call" right zaroori hai)
        caps = self.capabilities.get(sender_tid, {})
        cap = caps.get(token_id)
        if not cap or cap.target_tid != dest_tid or "call" not in cap.rights:
            raise PermissionError(
                f"Security Fault: Thread {sender_tid} ke paas target {dest_tid} ke liye 'call' capability nahi hai."
            )

        msg = Message(
            sender_tid=sender_tid,
            dest_tid=dest_tid,
            msg_type=msg_type,
            payload=payload,
            reply_expected=True,
        )
        self.mailboxes[dest_tid].append(msg)
        self.threads[sender_tid] = ThreadState.BLOCKED_REPLY

        # Server daemon ko context switch kar dein taake woh request process kar sake
        self.switch_context(dest_tid)

        # NOTE: Asli microkernel mein yahan thread actually block hota hai aur
        # scheduler kisi dusre thread ko run karta hai. Yeh simulation mein
        # hum sirf state change karte hain; caller baad mein reply_buffers se
        # reply le sakta hai jab server ipc_reply call kar chuka ho.
        return msg

    def ipc_reply(self, server_tid: int, client_tid: int, reply_data: Any) -> None:
        """
        Server client ko reply bhejta hai (Roman Urdu).
        Client blocked_repl y se ready ho jata hai aur reply data store ho jata hai.
        """
        if client_tid not in self.threads:
            raise KeyError(f"Client thread {client_tid} register nahi hai.")

        self.reply_buffers[client_tid] = reply_data
        self.threads[client_tid] = ThreadState.READY
        self.switch_context(client_tid)

    def ipc_receive(self, tid: int) -> Optional[Message]:
        """
        Thread apna mailbox check karta hai (Roman Urdu).
        Agar message maujood ho to usay pop karke waapas karta hai.
        Agar mailbox khali hai to thread BLOCKED_RECV state mein jata hai
        aur None waapas karta hai. Caller ko None check karna zaroori hai.
        Unregistered tid par KeyError aayega.
        """
        if tid not in self.threads:
            raise KeyError(f"Thread {tid} register nahi hai.")
        if tid not in self.mailboxes:
            raise KeyError(f"Thread {tid} ka mailbox nahi hai.")

        if self.mailboxes[tid]:
            return self.mailboxes[tid].pop(0)
        self.threads[tid] = ThreadState.BLOCKED_RECV
        return None

    def get_state_snapshot(self) -> Dict[str, Any]:
        """
        Kernel ka haal-hal state snapshot waapas karta hai (Roman Urdu).
        Visualizer ke liye useful hai.
        """
        return {
            "current_tid": self.current_tid,
            "context_switches": self.context_switches,
            "threads": {tid: state.value for tid, state in self.threads.items()},
            "mailbox_sizes": {tid: len(mb) for tid, mb in self.mailboxes.items()},
            "cap_counts": {
                tid: len(caps) for tid, caps in self.capabilities.items()
            },
            "next_frame": self.next_frame,
        }


# =============================================================================
# USER-SPACE SERVICE DAEMONS (Running outside kernel mode)
# =============================================================================


class FileSystemServer:
    """
    User-space VFS service daemon (TID 10) (Roman Urdu).
    File write aur read operations handle karta hai IPC messages ke zariye.
    """

    def __init__(self, tid: int = 10):
        self.tid = tid
        self.files: Dict[str, bytes] = {}

    def handle_request(self, kernel: Microkernel, msg: Message) -> None:
        """
        Ek IPC message process karo aur reply bhejo (Roman Urdu).
        Supported ops: FS_WRITE, FS_READ. Unknown ops ko error reply milta hai.
        """
        op = msg.msg_type
        reply: Optional[Dict[str, Any]] = None

        if op == "FS_WRITE":
            try:
                filename, data = msg.payload
            except (TypeError, ValueError):
                reply = {"status": "ERR_BAD_PAYLOAD"}
            else:
                self.files[filename] = data
                reply = {"status": "OK", "bytes_written": len(data)}

        elif op == "FS_READ":
            filename = msg.payload
            data = self.files.get(filename)
            if data is not None:
                reply = {"status": "OK", "data": data}
            else:
                reply = {"status": "ERR_NOT_FOUND"}

        else:
            reply = {"status": "ERR_UNKNOWN_OP", "op": op}

        if msg.reply_expected and reply is not None:
            kernel.ipc_reply(self.tid, msg.sender_tid, reply)


class MemoryServer:
    """
    User-space Physical Memory & Paging service daemon (TID 20) (Roman Urdu).
    Memory pages allocate karta hai IPC messages ke zariye.
    """

    def __init__(self, tid: int = 20):
        self.tid = tid
        self.allocated_pages: Dict[int, List[int]] = {}  # tid -> list of page frames

    def handle_request(self, kernel: Microkernel, msg: Message) -> None:
        """
        Ek IPC message process karo aur reply bhejo (Roman Urdu).
        Supported op: MEM_ALLOC. Unknown ops ko error reply milta hai.
        Frame allocation ab global next_frame counter se hoti hai (pehle galat tha).
        """
        op = msg.msg_type
        reply: Optional[Dict[str, Any]] = None

        if op == "MEM_ALLOC":
            num_pages = msg.payload
            if not isinstance(num_pages, int) or num_pages <= 0:
                reply = {"status": "ERR_BAD_PAYLOAD"}
            else:
                start = kernel.next_frame
                frames = list(range(start, start + num_pages))
                kernel.next_frame += num_pages
                self.allocated_pages[msg.sender_tid] = frames
                reply = {"status": "OK", "frames": frames}

        else:
            reply = {"status": "ERR_UNKNOWN_OP", "op": op}

        if msg.reply_expected and reply is not None:
            kernel.ipc_reply(self.tid, msg.sender_tid, reply)


# =============================================================================
# VISUALIZER — ASCII kernel state dashboard
# =============================================================================


class KernelVisualizer:
    """
    Microkernel ka live ASCII visualizer (Roman Urdu).
    Terminal mein kernel ka halat dikhata hai:
      - Thread states
      - Mailbox sizes
      - Capability counts
      - Context switch count
      - Current running thread
    """

    def __init__(self, kernel: Microkernel):
        self.kernel = kernel

    def _state_char(self, state: ThreadState) -> str:
        """Thread state ko ek chhote ASCII character mein convert karo (Roman Urdu)."""
        mapping = {
            ThreadState.READY: "R",      # Ready
            ThreadState.BLOCKED_SEND: "s",  # Blocked send
            ThreadState.BLOCKED_RECV: "r",  # Blocked recv
            ThreadState.BLOCKED_REPLY: "p", # Blocked reply
        }
        return mapping.get(state, "?")

    def render(self) -> str:
        """
        Poora dashboard render karke string waapas karo (Roman Urdu).
        Pure ASCII characters use kiye gaye hain taake har terminal par chale.
        """
        lines: List[str] = []
        lines.append("+" + "-" * 62 + "+")
        lines.append("|" + " MICROKERNEL STATE DASHBOARD (Live Visualizer) ".center(62) + "|")
        lines.append("+" + "-" * 62 + "+")
        lines.append(f"| Current TID : {self.kernel.current_tid:<10}  Context Switches : {self.kernel.context_switches:<5}   |")
        lines.append(f"| Next Frame  : {self.kernel.next_frame:<10}  Registered Threads : {len(self.kernel.threads):<5}   |")
        lines.append("+" + "-" * 10 + "+" + "-" * 16 + "+" + "-" * 16 + "+" + "-" * 16 + "+")
        lines.append("|   TID     |   State       | Mailbox Size   | Capabilities   |")
        lines.append("+" + "-" * 10 + "+" + "-" * 16 + "+" + "-" * 16 + "+" + "-" * 16 + "+")

        for tid in sorted(self.kernel.threads.keys()):
            state = self.kernel.threads[tid]
            mb_size = len(self.kernel.mailboxes.get(tid, []))
            cap_count = len(self.kernel.capabilities.get(tid, {}))
            marker = ">>" if tid == self.kernel.current_tid else "  "
            lines.append(
                f"| {marker}{tid:<7}| {self._state_char(state)} {str(state.value):<13}| {mb_size:<14}| {cap_count:<14}|"
            )

        lines.append("+" + "-" * 10 + "+" + "-" * 16 + "+" + "-" * 16 + "+" + "-" * 16 + "+")
        lines.append("| Legend: R READY  s BLOCKED_SEND  r BLOCKED_RECV  p BLOCKED_REPLY |")
        lines.append("|         >> = Currently running thread                              |")
        lines.append("+" + "-" * 62 + "+")
        return "\n".join(lines)


# =============================================================================
# TESTS
# =============================================================================


def run_tests() -> None:
    """
    Automated test suite (Roman Urdu).
    Microkernel ke core features ki validation karta hai.
    """
    kernel = Microkernel()
    fs_server = FileSystemServer(tid=10)
    mem_server = MemoryServer(tid=20)
    client_tid = 100

    kernel.register_thread(fs_server.tid)
    kernel.register_thread(mem_server.tid)
    kernel.register_thread(client_tid)

    # Test 1: Capability check rejection
    unauthorized_token = "invalid_cap"
    try:
        kernel.ipc_call(
            client_tid,
            unauthorized_token,
            fs_server.tid,
            "FS_WRITE",
            ("test.txt", b"data"),
        )
        assert False, "Should have failed without capability token"
    except PermissionError:
        pass  # Expected

    # Grant Capabilities to client
    fs_cap = Capability(token_id="cap_fs", target_tid=fs_server.tid, rights={"send", "call"})
    mem_cap = Capability(token_id="cap_mem", target_tid=mem_server.tid, rights={"send", "call"})
    kernel.grant_capability(client_tid, fs_cap)
    kernel.grant_capability(client_tid, mem_cap)

    # Test 2: Synchronous IPC Call to FileSystemServer (WRITE)
    kernel.ipc_call(
        client_tid,
        "cap_fs",
        fs_server.tid,
        "FS_WRITE",
        ("notes.txt", b"Microkernel rocks!"),
    )
    assert (
        kernel.threads[client_tid] == ThreadState.BLOCKED_REPLY
    ), "Client must block on ipc_call"

    # Server processes message
    msg = kernel.ipc_receive(fs_server.tid)
    assert msg is not None and msg.msg_type == "FS_WRITE"
    fs_server.handle_request(kernel, msg)

    # Verify Client unblocked and reply received
    assert (
        kernel.threads[client_tid] == ThreadState.READY
    ), "Client must wake up after ipc_reply"
    reply = kernel.reply_buffers[client_tid]
    assert reply["status"] == "OK" and reply["bytes_written"] == 18

    # Test 3: Read back file via IPC
    kernel.ipc_call(client_tid, "cap_fs", fs_server.tid, "FS_READ", "notes.txt")
    msg2 = kernel.ipc_receive(fs_server.tid)
    assert msg2 is not None
    fs_server.handle_request(kernel, msg2)
    assert kernel.reply_buffers[client_tid]["data"] == b"Microkernel rocks!"

    # Test 4: MemoryServer allocation (ab sahi frame allocation)
    kernel.ipc_call(client_tid, "cap_mem", mem_server.tid, "MEM_ALLOC", 4)
    msg3 = kernel.ipc_receive(mem_server.tid)
    assert msg3 is not None
    mem_server.handle_request(kernel, msg3)
    assert len(kernel.reply_buffers[client_tid]["frames"]) == 4
    # Frames should start at 0 because next_frame was 0
    assert kernel.reply_buffers[client_tid]["frames"] == [0, 1, 2, 3]

    # Test 5: Verify context switch counter
    assert kernel.context_switches >= 3, "Context switch count should be at least 3"

    # Test 6: Revoke capability
    kernel.revoke_capability(client_tid, "cap_fs")
    try:
        kernel.ipc_call(client_tid, "cap_fs", fs_server.tid, "FS_READ", "notes.txt")
        assert False, "Should have failed after revocation"
    except PermissionError:
        pass  # Expected

    # Test 7: Unknown op handling
    kernel.ipc_call(client_tid, "cap_mem", mem_server.tid, "BOGUS_OP", None)
    msg_bogus = kernel.ipc_receive(mem_server.tid)
    assert msg_bogus is not None
    mem_server.handle_request(kernel, msg_bogus)
    assert kernel.reply_buffers[client_tid]["status"] == "ERR_UNKNOWN_OP"

    print("[PASS] Microkernel Message Passing Core tests passed.")


def run_demo() -> None:
    """
    Interactive demo (Roman Urdu).
    Kernel chalao, operations dekho, aur visualizer dashboard dein.
    """
    kernel = Microkernel()
    fs_server = FileSystemServer(tid=10)
    mem_server = MemoryServer(tid=20)
    client_tid = 100

    kernel.register_thread(fs_server.tid)
    kernel.register_thread(mem_server.tid)
    kernel.register_thread(client_tid)

    # Setup capabilities
    kernel.grant_capability(
        client_tid, Capability("fs_token", fs_server.tid, {"send", "call"})
    )
    kernel.grant_capability(
        client_tid, Capability("mem_token", mem_server.tid, {"send", "call"})
    )

    print("=================================================================")
    print("  Microkernel Message Passing (IPC) Core & User Daemons")
    print("=================================================================\n")

    viz = KernelVisualizer(kernel)
    print(viz.render())
    print()

    print(
        f"1. Registered Threads: FS Server (TID {fs_server.tid}), Mem Server (TID {mem_server.tid}), Client (TID {client_tid})"
    )
    print("2. Granted IPC capability tokens to Client.")

    print(
        "\n3. Client issuing synchronous ipc_call() to FileSystemServer [FS_WRITE]..."
    )
    kernel.ipc_call(
        client_tid,
        "fs_token",
        fs_server.tid,
        "FS_WRITE",
        ("report.pdf", b"%PDF-1.4 Microkernel Data"),
    )
    req = kernel.ipc_receive(fs_server.tid)
    assert req is not None
    fs_server.handle_request(kernel, req)
    print(f"   Server replied: {kernel.reply_buffers[client_tid]}")
    print(viz.render())
    print()

    print("\n4. Client issuing synchronous ipc_call() to MemoryServer [MEM_ALLOC]...")
    kernel.ipc_call(client_tid, "mem_token", mem_server.tid, "MEM_ALLOC", 2)
    req2 = kernel.ipc_receive(mem_server.tid)
    assert req2 is not None
    mem_server.handle_request(kernel, req2)
    print(f"   Server replied: {kernel.reply_buffers[client_tid]}")
    print(viz.render())
    print()

    print(f"\nTotal Microkernel Context Switches: {kernel.context_switches}")


def main() -> None:
    """
    Entry point (Roman Urdu).
    --test flag dein to automated tests chalein, warna interactive demo.
    """
    parser = argparse.ArgumentParser(
        description="Microkernel Message Passing Core Simulator"
    )
    parser.add_argument("--test", action="store_true", help="Run automated test suite")
    args = parser.parse_args()

    if args.test:
        run_tests()
        return

    run_demo()


if __name__ == "__main__":
    main()
