import React,{useState} from 'react'
import axios from 'axios'

const DataSharing = () => {
    const [storage,setStorage]=useState(
        {
            id: sessionStorage.getItem("id")||"",
            name: sessionStorage.getItem("name")||"",
            price: sessionStorage.getItem("price")||"",
        }
    )
    //const[name,setName]=useState(sessionStorage.getItem("name")||"")
    const handleChange=(e)=>{
        setStorage({...storage,[e.target.name]:e.target.value})
        // setName(e.target.value)
        sessionStorage.setItem(e.target.name,e.target.value)
    }

    const postData =(e)=>{
      e.preventDefault()
      axios.post('http://localhost:5000/addProduct',storage)
    }
  return (
    <>
      <form onSubmit={postData}>
        Id<input name="id" onChange={handleChange} value={storage.id} /><br />
        Name<input name="name" onChange={handleChange} value={storage.name} /><br />
        Price<input name="price" onChange={handleChange} value={storage.price} />
        <button type="submit">Submit</button>
      </form>
    </>
  )
}

export default DataSharing
