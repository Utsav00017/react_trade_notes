// import React, { useState } from 'react';
// import axios from 'axios';
// import './App.css';

// const App = () => {
//   const [videoUrl, setVideoUrl] = useState('');
//   const [status, setStatus] = useState('');

//   const handleDownload = async () => {
//     if (!videoUrl) {
//       setStatus('URL daal bhai!');
//       return;
//     }

//     setStatus('Processing...');

//     try {
//       const response = await axios.post('http://localhost:5000/download', { url: videoUrl });
//       const { downloadUrl, title } = response.data;

//       if (!downloadUrl) {
//         setStatus('URL galat hai!');
//         return;
//       }

//       setStatus('Download shuru...');

//       const link = document.createElement('a');
//       link.href = downloadUrl;
//       link.download = `${title}.mp4`;
//       console.log(link)
//       // document.body.appendChild(link);
//       // link.click();
//       // document.body.removeChild(link);

//       setStatus('Download ho gaya!');
//     } catch (error) {
//       const errorMessage = error.response?.data?.error || error.message;
//       setStatus(`Error: ${errorMessage}`);
//       console.error('Frontend error:', error);
//     }
//   };

//   return (
//     <div className="container">
//       {/* <h2>Video Downloader</h2> */}
//       <input
//         type="text"
//         placeholder="YouTube, Vimeo, Dailymotion ya Instagram URL"
//         value={videoUrl}
//         onChange={(e) => setVideoUrl(e.target.value)}
//       />
//       <button onClick={handleDownload}>Download</button>
//       <p className={status.includes('Error') ? 'error' : ''}>{status}</p>
//     </div>
//   );
// };

// export default App;


// import React, { useState } from 'react';
// import axios from 'axios';
// import './App.css';

// const App = () => {
//   const [videoUrl, setVideoUrl] = useState('');
//   const [status, setStatus] = useState('');
//   const [qualityUrls, setQualityUrls] = useState(null);
//   const [title, setTitle] = useState('');

//   const handleFetchUrls = async () => {
//     if (!videoUrl) {
//       setStatus('URL daal bhai!');
//       return;
//     }

//     setStatus('Processing...');
//     setQualityUrls(null);

//     try {
//       const response = await axios.post('http://192.168.1.59:5000/download', { url: videoUrl });
//       const { qualityUrls, title } = response.data;

//       if (!qualityUrls || Object.keys(qualityUrls).length === 0) {
//         setStatus('URL galat hai ya quality URLs nahi mile!');
//         return;
//       }

//       setQualityUrls(qualityUrls);
//       setTitle(title);
//       setStatus('Quality options mil gaye! Select :');
//     } catch (error) {
//       const errorMessage = error.response?.data?.error || error.message;
//       setStatus(`Error: ${errorMessage}`);
//       console.error('Frontend error:', error);
//     }
//   };

//   const handleDownload = (quality, url) => {

//     console.log(qualityUrls)
//     console.log(url)

//     setStatus(`Downloading ${quality}...`);

//     const link = document.createElement('a');
//     link.href = url;
//     link.download = `${title}_${quality}.mp4`;
//     console.log(link)
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);

//     setStatus(`Downloaded ${quality}!`);


//   };

//   return (
//     <div className="container">
//       {/* <h2>Video Downloader</h2> */}
//       <input
//         type="text"
//         placeholder="Enter Url for video download..."
//         value={videoUrl}
//         onChange={(e) => setVideoUrl(e.target.value)}
//       />
//       <button onClick={handleFetchUrls}>Get Quality Options</button>
//       <p className={status.includes('Error') ? 'error' : ''}>{status}</p>
//       {qualityUrls && (
//         <div className="quality-options">
//           <h3>Available Qualities:</h3>
//           {Object.keys(qualityUrls).map(quality => (
//             <button
//               key={quality}
//               onClick={() => handleDownload(quality, qualityUrls[quality])}
//             >
//               Download {quality}
//             </button>
//           ))}
//         </div>
//       )}

//       {/* <div className=''>
//         <table style={{width:350, border:"0.2px solid blue "}}>
//           <thead >
//             <tr>
//               <th>name</th>
//               <th>subject</th>
//               <th>total</th>
//             </tr>
//           </thead>
//           <tbody>
//             <tr>
//               <td>something</td>
//             <td>english</td>
//             <td>001</td>
//             </tr>
//           </tbody>
//         </table>
//       </div> */}

//     </div>
//   );
// };

// export default App;

import React from 'react'
import Header from './components/Header'
import LeftMenu from './components/Menu'
import Details from './components/Details'
import { AppProvider } from './components/context/context'

function App() {
  return (
    <>
      <AppProvider>
        <Header />
        <div style={{ display: "flex", height: "100%", marginTop: 60 }}>
          <LeftMenu />
          <Details />
        </div>
      </AppProvider>
    </>
  )
}

export default App