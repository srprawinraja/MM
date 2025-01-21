
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.command === "startClicked") {
      
    } else if (message.command === "stopClicked") {
      
    } 
  });
  
   function startRecording(){
    const streamId = chrome.tabCapture.getMediaStreamId();
    console.log(streamId)
  }


