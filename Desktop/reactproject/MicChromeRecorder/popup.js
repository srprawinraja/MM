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

    chrome.runtime.sendMessage('startClicked', (response) => {
      startButton.style.display = 'none';
      // Show Start button
      stopButton.style.display = 'inline';
      // 3. Got an asynchronous response with the data from the service worker
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs.length > 0) {
          const activeTabId = tabs[0].id;
          console.log('Active Tab ID:', activeTabId);
      
          // Use the tab ID for something (e.g., pass it to getMediaStreamId)
          //chrome.tabCapture.getMediaStreamId({ consumerTabId: activeTabId }, (streamId) => {
            console.log('Stream ID:', chrome.tabCapture.getMediaStreamId());
          
            // Now, this streamId can be used in the tab with ID 123:
        //  });
          
      
      
    }});
    
  });

  // Add click event listener to the Stop button
  stopButton.addEventListener('click', function () {
    // Hide Stop button
    stopButton.style.display = 'none';
    // Show Start button
    startButton.style.display = 'inline';
    
    chrome.runtime.sendMessage('stopClicked', (response) => {
      // 3. Got an asynchronous response with the data from the service worker
      
    });

  });
});


});