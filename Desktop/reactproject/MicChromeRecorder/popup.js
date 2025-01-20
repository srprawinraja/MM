// Wait for the DOM to be fully loaded


window.onload = function() {
  console.log("hello");

  const startElement = document.getElementById("startButton");
  const stopElement = document.getElementById("stopButton");

  // Send message to background script to check recording status
  chrome.runtime.sendMessage({ command: "isRecording" }, (response) => {
    if(response){
      if(response.command){
        startElement.style.display = "none";
        stopElement.style.display = "inline";
        console.log("recording...")
      } else{
        stopElement.style.display = "none";
        startElement.style.display = "inline";
        console.log("not recording")

      }
    } else {
      console.log("responce is null");
    }
  });
};




document.addEventListener('DOMContentLoaded', function () {
    // Get references to the buttons
    const startButton = document.getElementById('startButton');
    const stopButton = document.getElementById('stopButton');
    // Add click event listener to the Start button

    startButton.addEventListener('click', function () {
      // Hide Start button
      startButton.style.display = 'none';
      // Show Stop button
      stopButton.style.display = 'inline';
      chrome.tabCapture.capture({ audio: true, video: false }, function(capturedStream) {
        chrome.runtime.sendMessage({ command: "startRecording", capturedStream:capturedStream}, (response)=>{
        

        });
      });
      
    });
  
    // Add click event listener to the Stop button
    stopButton.addEventListener('click', function () {
      // Hide Stop button
      stopButton.style.display = 'none';
      // Show Start button
      startButton.style.display = 'inline';
      chrome.runtime.sendMessage({ command: "stopRecording" }, (response) => {
        
      });
    });
  });
  

 