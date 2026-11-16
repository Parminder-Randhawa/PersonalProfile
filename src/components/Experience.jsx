const education = [
    {
        school: 'Simon Fraser University',
        degree: 'B.Sc. Computing Science',
        date: "2025 - 2025"
    },
    {
        school: 'University of British Columbia',
        degree: 'B.Sc. Computer Science',
        date: "2025 - Present"
    }
]

const experience = [
    {
        company: 'Pacific Cabs',
        role: 'Taxi Driver',
        date: '2026 - Present'
    },
    {
        company: 'Shoppers Drug Mart',
        role: 'Merchandiser',
        date: '2025 - 2026'
    }
]

const Experience = () => {
  return (
    <section id='experience'>
        <div className='education-section'>
            <h2 className='text-white font-semibold text-4xl lg:text-5xl'>
                Education
            </h2>
        </div>

        <div className='work-section'>
            <h2 className='text-white font-semibold text-4xl lg:text-5xl'>
                Experience
            </h2>
        </div>
    </section>
  )
}

export default Experience