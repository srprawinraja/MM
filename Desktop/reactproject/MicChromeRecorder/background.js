let mediaRecorderMic;
let audioChunksMic = [];
let isRecording=false;

  async function startRecordingMic() {
    try {
        // Request microphone access
   
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        console.log("Microphone access granted");
    
        // Create a MediaRecorder instance
        mediaRecorderMic = new MediaRecorder(stream);
    
        // When audio data is available, store it in an array
        mediaRecorderMic.ondataavailable = function(event) {
          audioChunksMic.push(event.data);
        };
    
        // When recording stops, create an audio blob and enable the stop button
        mediaRecorderMic.onstop = function() {
          const audioBlob = new Blob(audioChunksMic, { type: "audio/wav" });
          const audioUrl = URL.createObjectURL(audioBlob);
          audioChunksMic=[];
          const link = document.createElement("a");
          link.href = audioUrl;
          link.download = "mic-recording.wav"; // The file name for the downloaded audio
          link.click();
        };
    
        mediaRecorderMic.start();

    
      } catch (err) {
        // Log the error in the console
        console.error("Error accessing microphone:", err);

      }
      
    
  }

  function stopRecordingMic() {
    mediaRecorderMic.stop();
  }



  let mediaRecorder;
  let audioChunks = [];
  let audioContext;
  let audioSourceNode;
  let audioDestinationNode;
  let gainNode;
  let stream;
  
  // Start recording function
  async function startRecordingTab() {
    chrome.tabCapture.capture({ audio: true, video: false }, function(capturedStream) {
      if (capturedStream) {
        // Create an AudioContext to process and route the audio back to speakers
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // Create a source node from the captured audio stream
        audioSourceNode = audioContext.createMediaStreamSource(capturedStream);
        
        // Create a gain node to control the volume (optional)
        gainNode = audioContext.createGain();
        gainNode.gain.value = 1;  // Set volume to 1 (no change)
  
        // Create a destination node (the speakers)
        audioDestinationNode = audioContext.createMediaStreamDestination();
        
        // Connect the source to the gain node, and the gain node to the speakers
        audioSourceNode.connect(gainNode);
        gainNode.connect(audioContext.destination);  // This routes the audio back to the speakers
  
        // Start recording the audio from the captured stream
        mediaRecorder = new MediaRecorder(capturedStream);
        audioChunks = [];
  
        mediaRecorder.ondataavailable = function(event) {
          audioChunks.push(event.data);
        };
  
        mediaRecorder.onstop = function() {
          const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });
          const audioUrl = URL.createObjectURL(audioBlob);
  
          // Create an audio element to play back the recorded audio
          //const audio = new Audio(audioUrl);
         // audio.controls = true;  // Show controls for the user to manually play
          //document.body.appendChild(audio);
         // audio.play();  // Play immediately after recording finishes
  
          // Optionally trigger a download
          const downloadLink = document.createElement('a');
          downloadLink.href = audioUrl;
          downloadLink.download = 'recorded_audio.wav';
          downloadLink.click();
        };
  
        mediaRecorder.start();
        console.log('Recording started');
      } else {
        console.error('Failed to capture audio from the tab.');
      }
    });
  }
  
  // Stop recording function
  async function stopRecordingTab() {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      mediaRecorder.stop();
      console.log('Recording stopped');
    } else {
      console.log('No active recording to stop');
    }
  }


  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.command === "startRecording") {
      console.log("start recording clicked")
      isRecording=true;
    } else if (message.command === "stopRecording") {
        console.log("stop recording clicked")
        isRecording=false;
    } else if(message.command==="isRecording"){
        sendResponse({message:isRecording})
    }
  });
  


