import { useEffect, useState } from 'react';
import "../styles/App.css";

const initialInfo = {
  fullName: '',
  email: '',
  phone: ''

};

function GeneralInfo() {
  const [submittedData, setSubmittedData] = useState(() => {
    const savedData = localStorage.getItem('info-cv');
    return savedData ? JSON.parse(savedData) : initialInfo;
  });
  
  const [initialGeneralInfo, setInitialGeneralInfo] = useState(submittedData);
  
  const [isEditing, setIsEditing] = useState(() => {
    const savedData = localStorage.getItem('info-cv');
    return savedData ? false : true;
  });

  useEffect(() => {
    localStorage.setItem('info-cv', JSON.stringify(submittedData));
  }, [submittedData]);

  function handleChange (event) {
    const { name, value } = event.target;
    setInitialGeneralInfo((previousData) => ({
      ...previousData,
      [name]: value,
    })
    
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault(); 
    setSubmittedData(initialGeneralInfo);
    setIsEditing(false);
  };

  const handleEdit = () => {
    
    setInitialGeneralInfo(submittedData);
    setIsEditing(true);
  };

  return (
    <section className="general-info">
      <h2>General Information</h2>
      {
        isEditing ? (
          <form onSubmit={handleSubmit} className="form-layout" >
            <label>
              Full Name
              <input 
              type = "text"
              name = "fullName"
              value = {initialGeneralInfo.fullName}
              onChange = {handleChange}
              placeholder='Jane Doe'
              />
              </label>
            <label>
              E-mail
              <input
              type='email'
              name='email'
              value={initialGeneralInfo.email}
              onChange={handleChange}
              placeholder='abc@mail.com'
              />
            </label>
            <label>
              Phone No.
              <input
              type='tel'
              name='phone'
              value={initialGeneralInfo.phone}
              onChange={handleChange}
              placeholder='9999999999'
              />

            </label>
            <div className='submit-row'>
              <button type='submit'>Submit</button>
            </div>
          </form>          
            
         
        ) : (
          <div className='display-layout'>
             <p><span>Full Name:</span> {submittedData.fullName || '—'}</p>
          <p><span>Email:</span> {submittedData.email || '—'}</p>
          <p><span>Phone:</span> {submittedData.phone || '—'}</p>

          <div className="button-row">
            <button type="button" onClick={handleEdit}>Edit</button>
          </div>
        
        </div>
        )
      }
      
    </section>
  );
}

export default GeneralInfo;