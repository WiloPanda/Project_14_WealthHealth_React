import React, { useState } from 'react'
import FormCreateEmployee from '@/Components/FormCreateEmployee';


const CreateEmployee = () => {

    return (
        <section className="create-employee-page">
            <h1 className='HRnet-title'>HRnet</h1>
            <h2 className='HRnet-title'>Create Employee</h2>
            <FormCreateEmployee />
        </section >
    )
}

export default CreateEmployee
