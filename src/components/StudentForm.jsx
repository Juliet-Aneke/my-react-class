import { useState } from "react";

function StudentForm() {
    const [studentData, setStudentData] = useState({
        fullName: "",
        email: "",
        phone: "" ,
        gender: "",
        course: "",
        password: ""

    });


    function handleChange(field, value) {
        setStudentData((prev) => ({
            ...prev,
            [field]: value
        }));
    }

    return (
        <div className="flex flex-col gap-8 py-10 w-full max-w-md">
            <h2 className="font-bold text-4xl">Student Form</h2>

            <form className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                    <label htmlFor="fullname">Full Name</label>
                    <input 
                        type="text" 
                        placeholder="Example: John Doe" 
                        className="input" 
                        id="fullname"
                        value={studentData.fullName}
                        onChange={(event) => handleChange("fullName", event.target.value)}
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="email">Email</label>
                    <input 
                        type="email" 
                        placeholder="john@mail.com" 
                        className="input"
                        id="email" 
                        value={studentData.email}
                        onChange={(event) => handleChange("email", event.target.value)}
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="phone">Phone Number</label>
                    <input 
                        type="tel" 
                        placeholder="Enter your phone number" 
                        className="input"
                        id="phone" 
                        value={studentData.phone}
                        onChange={(event) => handleChange("phone", event.target.value)}
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="gender">Gender</label>
                    <select 
                        id="gender" 
                        className="input" 
                        value={studentData.gender}
                        onChange={(event) => handleChange("gender", event.target.value)}
                    >
                        <option value="">Select a gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                    </select>
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="course">Course</label>
                    <select 
                        id="course" 
                        className="input" 
                        value={studentData.course}
                        onChange={(event) => handleChange("course", event.target.value)}
                    >
                        <option value="">Select a course</option>
                        <option value="react">React</option>
                        <option value="javascript">JavaScript</option>
                        <option value="html/css">HTML/CSS</option>
                    </select>
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="password">Password</label>
                    <input 
                        type="password" 
                        id="password" 
                        className="input" 
                        placeholder="Enter your password"
                        value={studentData.password}
                        onChange={(event) => handleChange("password", event.target.value)}
                    />
                </div>
                <button 
                type="submit"
                className="bg-blue-600 text-white p-3 rounded-lg"
                >
                Register Student
                </button>
            </form>
        </div>
    )
}

export default StudentForm;