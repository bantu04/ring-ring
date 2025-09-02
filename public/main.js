const socket = io();
const localVideo = document.getElementById("localVideo");
const remoteVideo = document.getElementById("remoteVideo");

const peer = new RTCPeerConnection({
  iceServers: [{ urls: "stun:stun.l.google.com:19302" }]
});

const roomName = "love-room";

navigator.mediaDevices.getUserMedia({ video: true, audio: true })
  .then(stream => {
    localVideo.srcObject = stream;
    stream.getTracks().forEach(track => peer.addTrack(track, stream));
  }).catch(error => {
    alert("Camera/Mic access denied: " + error.message);
  });

peer.ontrack = event => {
  remoteVideo.srcObject = event.streams[0];
};

peer.onicecandidate = event => {
  if (event.candidate) {
    socket.emit("ice-candidate", event.candidate, roomName);
  }
};

socket.emit("join-room", roomName);

socket.on("ready", startCall);

async function startCall() {
  const offer = await peer.createOffer();
  await peer.setLocalDescription(offer);
  socket.emit("offer", offer, roomName);
}

socket.on("offer", async offer => {
  await peer.setRemoteDescription(new RTCSessionDescription(offer));
  const answer = await peer.createAnswer();
  await peer.setLocalDescription(answer);
  socket.emit("answer", answer, roomName);
});

socket.on("answer", async answer => {
  await peer.setRemoteDescription(new RTCSessionDescription(answer));
});

socket.on("ice-candidate", candidate => {
  peer.addIceCandidate(new RTCIceCandidate(candidate));
});
