import { useEffect, useState } from "react";
import "../styles/App.css";

const initialEdudation = [{
    id: crypto.randomUUID(),
    schoolName: '',
    studyTitle: '',
    studyTime: ''
}];

function EducationSection() {
    
    const [submittedData, setSubmittedData] = useState(() => {
        const savedData = localStorage.getItem('education-cv');
        return savedData ? JSON.parse(savedData) : initialEdudation;
    });
    const [educationData, setEducationData] = useState(submittedData);

    const [isEditing, setIsEditing] = useState(() => {
        const savedData = localStorage.getItem('education-cv');
        return savedData ? false : true;
    });

    useEffect(() => {
        localStorage.setItem('education-cv', JSON.stringify(submittedData));
    }, [submittedData]);

    function handleChange(event, id) {
        const {name, value} = event.target;
        setEducationData((previousData) =>
            previousData.map((experience) => {
                if (experience.id == id) {
                    return {...experience,[name]: value};
                }
            return experience;
        }));
    }

    function handleSubmit(event) {
        event.preventDefault();
        setSubmittedData(educationData);
        setIsEditing(false);
    }

    function handleEdit(event) {
        setEducationData(submittedData);
        setIsEditing(true);
    }

    function handleAddEducation() {
        setEducationData((previousData) => [
            ...previousData,
            {
                id: crypto.randomUUID(),
                schoolName: '',
                studyTitle: '',
                studyTime: ''   
            }]
        );
    }

    function handleDeletion(id) {
        setEducationData((previousData) =>
            previousData.filter((experience) => experience.id !== id)
    );
    }

    return(
        <section className="card">
            <h2>Education Details</h2>


            {isEditing ? (
                <form onSubmit={handleSubmit} className="form-layout">
                    {educationData.map((experience) => (
                        <div key={experience.id} className="education-entry">
                    <label>
                        Name of the University
                        <input 
                        type="text"
                        name="schoolName"
                        value={experience.schoolName}
                        onChange={(event) => handleChange(event, experience.id)}
                        placeholder="ABC University"
                        />
                    
                    </label>
                    <label>
                        Name of the Degree
                        <input
                        type="text"
                        name="studyTitle"
                        value={experience.studyTitle}
                        onChange={(event) => handleChange(event, experience.id)}
                        placeholder="Bachelor of Arts"
                        />
                    </label>
                    <label>
                        Duration of Degree
                        <input
                        type="text"
                        name="studyTime"
                        value={experience.studyTime}
                        onChange={(event) => handleChange(event, experience.id)}
                        placeholder="2022-2026"
                        />
                    </label>
                    <button type="button" onClick={() => handleDeletion(experience.id)} className="del-btn">Delete</button>
                    <hr />
                    </div>
                    ))}

                    <button type="button" onClick={handleAddEducation} className="add-btn">+ Add</button>
                    <div className="button-row">
                        <button type="submit">Submit</button>
                    </div>

                </form>
            ) : (
                <div className="display-layout">
                {submittedData.map((experience) => (
                <div key={experience.id} className="education-display-entry">        
                <p><span>University:</span> {experience.schoolName || '—'}</p>
                <p><span>Degree:</span> {experience.studyTitle || '—'}</p>
                <p><span>Duration:</span> {experience.studyTime || '—'}</p>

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

export default EducationSection;