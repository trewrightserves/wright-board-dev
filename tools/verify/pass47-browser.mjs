/* Close only the browser created by the calling harness. Mac headless Chrome may hold shutdown open.
   Bound cleanup after assertions, then terminate that exact child process and detach its transport. */
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
export async function closePass47Browser(browser){
 const child=browser.process();let closed=false;
 const closing=browser.close().then(()=>{closed=true;}).catch(()=>{});
 await Promise.race([closing,wait(10000)]);
 if(!closed){if(child&&child.exitCode===null){child.kill('SIGTERM');await Promise.race([closing,wait(2000)]);if(child.exitCode===null)child.kill('SIGKILL');}browser.disconnect();child?.stdout?.destroy();child?.stderr?.destroy();}
}
