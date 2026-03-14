import React, { useState } from 'react'
import { toast } from 'react-toastify'

const App = () => {

    const [formData, setFormData] = useState({
        name: "", email: "", password: "", cpassword: "", gender: "", city: "", message: "",
        course: "", grid: "", age: "", mobile: ""
    })

    const [formErrors, setFormErrors] = useState({})

    const handleInputChange = (e) => {
        const { name, value } = e.target;

        setFormData({ ...formData, [name]: value })
        setFormErrors({ ...formErrors, [name]: false })
    }



    const handleFormSubmit = (e) => {
        e.preventDefault();

        let validationErrors = {}
        const emailRgx = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
        const mobileRgx = /^[6-9]\d{9}$/

        if (formData.name.trim() === "")
            validationErrors.name = true;

        if (formData.email.trim() === "" || !emailRgx.test(formData.email))
            validationErrors.email = true;

        if (formData.password.trim().length < 8)
            validationErrors.password = true;

        if (formData.cpassword.trim() === "" || formData.cpassword !== formData.password)
            validationErrors.cpassword = true;

        if (formData.gender.trim() === "")
            validationErrors.gender = true;

        if (formData.city.trim() === "")
            validationErrors.city = true;

        if (formData.message.trim() === "")
            validationErrors.message = true;

        if (formData.course.trim() === "")
            validationErrors.course = true;

        if (formData.grid.trim() === "")
            validationErrors.grid = true;

        if (formData.age.trim() === "" || formData.age < 18)
            validationErrors.age = true;

        if (formData.mobile.trim() === "" || !mobileRgx.test(formData.mobile))
            validationErrors.mobile = true;

        setFormErrors(validationErrors)

        if (Object.keys(validationErrors).length === 0) {
            toast.success("Form Submitted Successfully 🎉");
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-slate-800 to-black p-6">

            <div className="w-full max-w-4xl bg-black/10 backdrop-blur-xl border border-black/20 rounded-3xl shadow-2xl p-10">

                <h2 className="text-4xl font-bold text-center text-white mb-10">
                    🚀 Registration Form
                </h2>

                <form noValidate onSubmit={handleFormSubmit} className="grid md:grid-cols-2 gap-6">


                    <div>
                        <label className="block text-gray-300 text-sm mb-2">Full Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="John Doe"
                            className={`w-full px-4 py-3 rounded-xl bg-white/5 text-white border 
                            ${formErrors.name ? "border-yellow-500" : "border-white/20"}`}
                        />
                        {formErrors.name && <p className="text-yellow-400 text-sm mt-1">Please enter valid name</p>}
                    </div>


                    <div>
                        <label className="block text-gray-300 text-sm mb-2">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="abc@gmail.com"
                            className={`w-full px-4 py-3 rounded-xl bg-white/5 text-white border 
                            ${formErrors.email ? "border-yellow-500" : "border-white/20"}`}
                        />
                        {formErrors.email && <p className="text-yellow-400 text-sm mt-1">Invalid Email Address</p>}
                    </div>


                    <div>
                        <label className="block text-gray-300 text-sm mb-2">Mobile</label>
                        <input
                            type="text"
                            name="mobile"
                            value={formData.mobile}
                            onChange={handleInputChange}
                            placeholder="Enter mobile number"
                            className={`w-full px-4 py-3 rounded-xl bg-white/5 text-white border 
                            ${formErrors.mobile ? "border-yellow-500" : "border-white/20"}`}
                        />
                        {formErrors.mobile && <p className="text-yellow-400 text-sm mt-1">Invalid mobile number</p>}
                    </div>


                    <div>
                        <label className="block text-gray-300 text-sm mb-2">Age</label>
                        <input
                            type="number"
                            name="age"
                            value={formData.age}
                            onChange={handleInputChange}
                            placeholder="Enter age"
                            className={`w-full px-4 py-3 rounded-xl bg-white/5 text-white border 
                            ${formErrors.age ? "border-yellow-500" : "border-white/20"}`}
                        />
                        {formErrors.age && <p className="text-yellow-400 text-sm mt-1">Age must be 18+</p>}
                    </div>


                    <div>
                        <label className="block text-gray-300 text-sm mb-2">City</label>
                        <select
                            name="city"
                            value={formData.city}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-3 rounded-xl bg-white/5 text-black border 
                            ${formErrors.city ? "border-yellow-500" : "border-white/20"}`}
                        >
                            <option value="">Choose City</option>
                            <option value="1">Surat</option>
                            <option value="2">Ahmedabad</option>
                            <option value="3">Vadodara</option>
                            <option value="4">Gandhinagar</option>
                        </select>
                        {formErrors.city && <p className="text-yellow-400 text-sm mt-1">Please select a city</p>}
                    </div>


                    <div>
                        <label className="block text-gray-300 text-sm mb-2">Gender</label>
                        <div className="flex gap-6 text-white">
                            <label className="flex items-center gap-2">
                                <input type="radio" name="gender" value="male"
                                    checked={formData.gender === "male"}
                                    onChange={handleInputChange}
                                    className="accent-purple-500 scale-110"
                                />
                                Male
                            </label>
                            <label className="flex items-center gap-2">
                                <input type="radio" name="gender" value="female"
                                    checked={formData.gender === "female"}
                                    onChange={handleInputChange}
                                    className="accent-pink-500 scale-110"
                                />
                                Female
                            </label>
                        </div>
                        {formErrors.gender && <p className="text-yellow-400 text-sm mt-1">Please select gender</p>}
                    </div>


                    <div>
                        <label className="block text-gray-300 text-sm mb-2">GR ID</label>
                        <input
                            type="text"
                            name="grid"
                            value={formData.grid}
                            onChange={handleInputChange}
                            placeholder="Enter GR ID"
                            className={`w-full px-4 py-3 rounded-xl bg-white/5 text-white border 
                            ${formErrors.grid ? "border-yellow-500" : "border-white/20"}`}
                        />
                        {formErrors.grid && <p className="text-yellow-400 text-sm mt-1">GR ID required</p>}
                    </div>


                    <div>
                        <label className="block text-gray-300 text-sm mb-2">Course</label>

                        <select
                            name="course"
                            value={formData.course}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-3 rounded-xl bg-white/5 text-white border 
                            ${formErrors.course ? "border-yellow-500" : "border-white/20"}`}
                        >
                            <option value="">Select Course</option>
                            <option value="Full Stack Developer">Full Stack Developer</option>
                            <option value="UI/UX Designer">UI/UX Designer</option>
                        </select>

                        {formErrors.course && (
                            <p className="text-yellow-400 text-sm mt-1">Course required</p>
                        )}
                    </div>



                    <div className="md:col-span-2">
                        <label className="block text-gray-300 text-sm mb-2">Message</label>
                        <textarea
                            rows={3}
                            name="message"
                            value={formData.message}
                            onChange={handleInputChange}
                            placeholder="Write your thoughts..."
                            className={`w-full px-4 py-3 rounded-xl bg-white/5 text-white border 
                            ${formErrors.message ? "border-yellow-500" : "border-white/20"}`}
                        />
                        {formErrors.message && <p className="text-yellow-400 text-sm mt-1">Message cannot be empty</p>}
                    </div>


                    <div>
                        <label className="block text-gray-300 text-sm mb-2">Password</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-3 rounded-xl bg-white/5 text-white border 
                            ${formErrors.password ? "border-yellow-500" : "border-white/20"}`}
                        />
                        {formErrors.password && <p className="text-yellow-400 text-sm mt-1">Minimum 8 characters</p>}
                    </div>

                    <div>
                        <label className="block text-gray-300 text-sm mb-2">Confirm Password</label>
                        <input
                            type="password"
                            name="cpassword"
                            value={formData.cpassword}
                            onChange={handleInputChange}
                            className={`w-full px-4 py-3 rounded-xl bg-white/5 text-white border 
                            ${formErrors.cpassword ? "border-yellow-500" : "border-white/20"}`}
                        />
                        {formErrors.cpassword && <p className="text-yellow-400 text-sm mt-1">Passwords must match</p>}
                    </div>


                    <div className="md:col-span-2">
                        <button
                            type="submit"
                            className="w-full py-4 rounded-2xl text-lg font-semibold text-white bg-gradient-to-r from-black-500 via-black-500 to-black-500 hover:scale-105 transition duration-300 shadow-xl"
                        >
                            Submit
                        </button>
                    </div>

                </form>
            </div>
        </div>
    )
}

export default App