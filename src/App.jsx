import { useState } from "react"
import { SuccessMessage } from "./SuccessMessage";

function App() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [queryType, setQueryType] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSucess] = useState(false)

  const validate = () => {
    const newErrors = {};
    const nameRegex = /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/
    const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/

    if (!firstName.trim()) {
      newErrors.firstName = "This field is required";
    } else if (!nameRegex.test(firstName)) {
      newErrors.firstName = "Please enter a valid name";
    }

    if (!lastName.trim()) {
      newErrors.lastName = "This field is required";
    } else if (!nameRegex.test(lastName)) {
      newErrors.lastName = "Please enter a valid name";
    }

    if (!email.trim()) {
      newErrors.email = "This field is required";
    } else if (!emailRegex.test(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!queryType) {
      newErrors.queryType = "Please select a query type";
    }

    if (!message.trim()) {
      newErrors.message = "This field is required";
    }

    if (consent === false) {
      newErrors.consent = "To submit this form, please consent to being contacted";
    }

    return newErrors;
  }

  const formatName = (name) => {
    return name.toLowerCase();
  }

  const resetValues = () => {
    setFirstName('');
    setLastName('');
    setEmail('');
    setQueryType('');
    setMessage('');
    setConsent(false);
    setErrors({});
  }

  const handleSubmit = (e) => {
    e.preventDefault();
  

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSucess(true);
      resetValues()
      setTimeout(() => { 
        setSucess(false);
      }, 4000);
    }
  }

  return (
    <main className="flex flex-col min-h-screen justify-center">
      <div className="max-w-[375px] lg:max-w-[1440px] lg:min-w-[800px] m-auto bg-white text-[hsl(187,24%,22%)] px-5 py-6 rounded-xl
                      lg:px-10 lg:py-10">
        <h1 className="font-bold text-2xl mb-5 lg:text-4xl">Contact Us</h1>

        <form onSubmit={handleSubmit}>
          {/* name */}
          <div className="flex flex-col gap-1 mb-4 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:text-xl">
            <div className="flex flex-col gap-1 w-full">
              <div>
                <label htmlFor="first-name" className="text-[hsl(187,24%,22%)]">First Name</label>
                <span className="ml-2 text-green-600">*</span>
              </div>
              <input type="text" name="first-name" value={formatName(firstName)} onChange={(e) => setFirstName(e.target.value)}
                    className={`w-full border rounded-md py-2 hover:outline hover:outline-green-700
                              cursor-pointer focus:outline focus:outline-green-700 pl-5 capitalize lg:py-3
                              ${errors.firstName ? "outline outline-red-500 focus:border-red-500 mb-0 border-transparent" : "border-[hsl(187,24%,22%)] mb-4 lg:mb-2"}`}
                    />

              {errors.firstName && (
                <p className="text-red-600 text-sm lg:text-[1rem] ml-1">{errors.firstName}</p>
              )}
            </div>
            
            <div className="flex flex-col gap-1 w-full">
              <div>
                <label htmlFor="last-name" className="text-[hsl(187,24%,22%)]">Last Name</label>
                <span className="ml-2 text-green-600">*</span>
              </div>
              <input type="text" name="last-name" value={formatName(lastName)} onChange={(e) => setLastName(e.target.value)}
                    className={`w-full border rounded-md py-2 hover:outline hover:outline-green-700
                              cursor-pointer focus:outline focus:outline-green-700 pl-5 capitalize lg:py-3
                              ${errors.lastName ? "outline outline-red-500 focus:border-red-500 mb-0 border-transparent" : "border-[hsl(187,24%,22%)] mb-4 lg:mb-2"}`}
                    />
              {errors.lastName && (
                <p className="text-red-600 text-sm lg:text-[1rem] ml-1">{errors.lastName}</p>
              )}
            </div>

          </div>

          {/* email */}
          <div className="flex flex-col gap-1 mb-4 lg:text-xl">
            <div>
              <label htmlFor="email" className="text-[hsl(187,24%,22%)]">Email Address</label>
              <span className="ml-2 text-green-600">*</span>
            </div>
            <input type="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)}
                    className={`w-full border rounded-md py-2 hover:outline hover:outline-green-700
                                cursor-pointer focus:outline focus:outline-green-700 pl-5 capitalize lg:py-3
                                ${errors.email ? "border-red-500 focus:border-red-500 mb-0" : "border-[hsl(187,24%,22%)]"}`}
                      />
            {errors.email && (
              <p className="text-red-600 text-sm lg:text-[1rem] ml-1">{errors.email}</p>
            )}
          </div>

          {/* types */}
          <fieldset className="flex flex-col gap-1 mb-4 lg:text-xl">
            <div className="flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-4">
              <div className="flex flex-col gap-1 w-full">
                <div className="flex">
                  <legend className="text-[hsl(187,24%,22%)]">Query Type</legend>
                  <span className="ml-2 text-green-600">*</span>
                </div>
                <label className="inline-flex flex-row items-center w-full border border-[hsl(187,22%,15%)] rounded-md py-2 hover:outline hover:outline-green-700 
                                cursor-pointer pl-5 gap-3 has-checked:outline-green-700 has-checked:outline has-checked:bg-green-100 lg:py-3">
                  <div className="relative flex items-center">
                    <input type="radio" name="type" value='general' onChange={(e) => setQueryType(e.target.value)}
                            className="peer appearance-none cursor-pointer border rounded-full h-5 w-5 checked:border-green-900
                                      border-[hsl(187,24%,22%)] transition-all"
                            checked={queryType === 'general'}
                            />
                    <span className="absolute bg-green-900 w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity
                                      duration-200 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    </span>
                  </div>
                  <span className="cursor-pointer">General Enquiry</span>
                </label>
              </div>

              <label className="inline-flex flex-row items-center w-full border border-[hsl(187,24%,22%)] rounded-md py-2 hover:outline hover:outline-green-700 
                              cursor-pointer pl-5 lg:mt-7 gap-3 has-checked:outline-green-700 has-checked:outline has-checked:bg-green-100 lg:py-3">
                <div className="relative flex items-center">
                  <input type="radio" name="type" value='support' onChange={(e) => setQueryType(e.target.value)}
                          className="peer appearance-none cursor-pointer border rounded-full h-5 w-5 checked:border-green-900
                                    border-[hsl(187,24%,22%)] transition-all"
                          checked={queryType === 'support'}
                          />
                  <span className="absolute bg-green-900 w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity
                                    duration-200 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  </span>
                </div>
                <span className="cursor-pointer">Support Request</span>
              </label>
            </div>
              {errors.queryType && (
                <p className="text-red-600 text-sm lg:text-[1rem] ml-1">{errors.queryType}</p>
              )}
          </fieldset>

          {/* message */}
          <div className="flex flex-col gap-1 mb-4 lg:text-xl">
            <div>
              <label htmlFor="email" className="text-[hsl(187,24%,22%)]">Message</label>
              <span className="ml-2 text-green-600">*</span>
            </div>
            <textarea name="message" value={message} onChange={(e) => setMessage(e.target.value)}
                  className={`w-full min-h-50 border border-[hsl(187,24%,22%)] rounded-md py-3 hover:outline hover:outline-green-700
                            cursor-pointer focus:border-green-700 focus:outline focus:outline-green-700 px-5 resize-none
                            ${errors.firstName ? "outline outline-red-500 focus:border-red-500 mb-0 border-transparent" : "border-[hsl(187,24%,22%)] mb-4"}`}
                  />
            {errors.message && (
              <p className="text-red-600 text-sm lg:text-[1rem] ml-1">{errors.message}</p>
            )}
          </div>

          {/* check consent */}
          <div className="flex flex-col relative mb-7 lg:text-xl">
            <div className="flex text-center lg:gap-3">
              <label className="flex items-center relative">
                <input type="checkbox" name="consent" value={consent} className="peer appearance-none border w-4 h-4 lg:w-6 lg:h-6 checked:bg-green-900 m-auto"
                      onChange={(e) => setConsent(e.target.value)}/>
                <span className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white
                                opacity-0 peer-checked:opacity-100  transition-opacity duration-200 text-[12px]" >✓</span>
              </label>
              <div>
                <label htmlFor="consent" className="ml-2">I consent to being contacted by the team</label>
                <span className="ml-1 text-green-600">*</span>
              </div>
            </div>
            {errors.consent && (
              <p className="text-red-600 text-sm lg:text-[1rem]">{errors.consent}</p>
            )}
          </div>

          <button type="submit" className="bg-green-900 text-white w-full py-2 rounded-md font-semibold 
                                            hover:brightness-120 cursor-pointer lg:text-xl lg:py-4"
                                >Submit</button>
        </form>
      </div>
      
      <SuccessMessage success={success}/>
    </main>
  )
}

export default App
