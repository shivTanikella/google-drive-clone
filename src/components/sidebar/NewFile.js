import React, { useState } from 'react'
import AddIcon from '@mui/icons-material/Add'
import Modal   from '@mui/material/Modal'
import Box     from '@mui/material/Box'

import '../../styles/NewFile.css'
import { storage, db } from '../../firebase'
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'

export default function NewFile() {
  const [open, setOpen]         = useState(false)
  const [file, setFile]         = useState(null)
  const [uploading, setUploading] = useState(false)

  const handleChange = e => {
    if (e.target.files[0]) setFile(e.target.files[0])
  }

  const handleUpload = async () => {
    if (!file) return
    setUploading(true)

    try {
      const fileRef = ref(storage, `files/${file.name}`)
      const snapshot = await uploadBytes(fileRef, file)
      const url = await getDownloadURL(fileRef)

      await addDoc(collection(db, 'myFiles'), {
        timestamp: serverTimestamp(),
        caption:   file.name,
        fileUrl:   url,
        size:      snapshot.metadata.size,
      })

      setFile(null)
      setOpen(false)
    } catch (err) {
      console.error("Upload failed:", err)
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className='newFile'>
      <div className='newFile__container' onClick={() => setOpen(true)}>
        <AddIcon />
        <p>New</p>
      </div>

      <Modal open={open} onClose={() => setOpen(false)}>
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 400,
            bgcolor: 'background.paper',
            border: '2px solid #000',
            boxShadow: 5,
            p: 2,
          }}
        >
          <p>Select files you want to upload!</p>

          {uploading ? (
            <p>Uploading...</p>
          ) : (
            <>
              <input type='file' onChange={handleChange} />
              <button onClick={handleUpload} disabled={!file}>
                Upload
              </button>
            </>
          )}
        </Box>
      </Modal>
    </div>
  )
}
