// Wait for the DOM to be fully loaded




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
      chrome.runtime.sendMessage({ command: "startRecording" });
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
  

 