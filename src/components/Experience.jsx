import { useEffect, useState } from 'react';
import '../styles/App.css';

const initialExperience = [{
  id: crypto.randomUUID(),
  companyName: '',
  positionTitle: '',
  responsibilities: '',
  dateFrom: '',
  dateUntil: '',
}];

function ExperienceSection() {
 
  const [submittedData, setSubmittedData] = useState(() => {
    const savedData = localStorage.getItem("experience-cv");
    return savedData ? JSON.parse(savedData) : initialExperience;
  });

  const [formData, setFormData] = useState(submittedData);

  const [isEditing, setIsEditing] = useState(() => {
    const savedData = localStorage.getItem("experience-cv");
    return savedData ? false : true;
  });

  useEffect(() => {
    localStorage.setItem('experience-cv', JSON.stringify(submittedData));
  }, [submittedData]);

  function handleChange(event, id) {
    const { name, value } = event.target;

    setFormData((previousData) => 
      previousData.map((experience) => {
      if (experience.id == id)  {
        return {...experience, [name]: value};
      }

      return experience;

  }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmittedData(formData);
    setIsEditing(false);
  }

  function handleEdit() {
    setFormData(submittedData);
    setIsEditing(true);
  }

  function handleAddExperience() {
    setFormData((previousData) => [
      ...previousData,
      {
      id: crypto.randomUUID(),
      companyName: '',
      positionTitle: '',
      responsibilities: '',
      dateFrom: '',
      dateUntil: '', 
      }
    ])
  }

  function handleDeletion(id) {
    setFormData((previousData) => 
      previousData.filter((experience) => experience.id !== id)
    );
  }

  return (
    <section className="card">
      <h2>Experience</h2>

      {isEditing ? (
        <form onSubmit={handleSubmit} className="form-layout">
          {formData.map((experience) => (
        <div key={experience.id} className='experience-entry'>
          <label>
            Company Name
            <input
              type="text"
              name="companyName"
              value={experience.companyName}
              onChange={(event) => handleChange(event, experience.id)}
              placeholder="Acme Pvt. Ltd."
            />
          </label>

          <label>
            Position Title
            <input
              type="text"
              name="positionTitle"
              value={experience.positionTitle}
              onChange={(event) => handleChange(event, experience.id)}
              placeholder="Frontend Intern"
            />
          </label>

          <label>
            Main Responsibilities
            <textarea
              name="responsibilities"
              value={experience.responsibilities}
              onChange={(event) => handleChange(event, experience.id)}
              rows="4"
              placeholder="Built UI components, fixed bugs, wrote reusable code..."
            />
          </label>

          <label>
            Date From
            <input
              type="text"
              name="dateFrom"
              value={experience.dateFrom}
              onChange={(event) => handleChange(event, experience.id)}
              placeholder="Jan 2025"
            />
          </label>

          <label>
            Date Until
            <input
              type="text"
              name="dateUntil"
              value={experience.dateUntil}
              onChange={(event) => handleChange(event, experience.id)}
              placeholder="Mar 2026 / Present"
            />
          </label>
          <button type='button' onClick={() => handleDeletion(experience.id)} className='del-btn'>Delete</button>
          <hr />
          </div>
          ))}

          <button type='button' onClick={handleAddExperience} className='add-btn'> + Add</button>

          

          <div className="button-row">
            <button type="submit">Submit</button>
          </div>
        </form>
      ) : (
        <div className="display-layout">
          {submittedData.map((experience) => (
            <div key={experience.id} className='experience-display-entry'>
              <p><span>Company:</span> {experience.companyName || '—'}</p>
              <p><span>Role:</span> {experience.positionTitle || '—'}</p>
              <p><span>Responsibilities:</span> {experience.responsibilities || '—'}</p>
              <p>
                <span>Dates:</span> {experience.dateFrom || '—'} to {experience.dateUntil || '—'}
              </p>
            <hr />
            </div> 
          ))}
          <div className="button-row">
            <button type="button" onClick={handleEdit}>Edit</button>
          </div>
        </div>
      )}

     </section>
  );
}

export default ExperienceSection;
