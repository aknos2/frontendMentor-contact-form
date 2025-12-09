import successIcon from './assets/images/icon-success-check.svg'

export function SuccessMessage({success}) {
  return (
    <div className={`flex flex-col gap-2 bg-emerald-900 w-full max-w-[90%]
                    absolute rounded-xl p-5 text-white transition-all ease-in-out duration-300
                    left-1/2 transform -translate-x-1/2 lg:max-w-[40%] lg:text-2xl lg:p-7
                    ${success ? 'top-10 opacity-100' : '-top-20 opacity-0 pointer-events-none'}`}>
      <div className='flex gap-2'>
        <img src={successIcon} alt="success" />
        <p className='font-bold'>Message sent!</p>
      </div>

      <p className='text-sm lg:text-[1.2rem]'>Thanks for completing the form. We'll be in touch soon!</p>
    </div>
  )
}