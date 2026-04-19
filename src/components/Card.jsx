import React from 'react'

const Card = (prop) => {
    return (
        <div>
            <a href={prop.elem.url} target="_blank">
                <div>
                    <div className='h-40 w-44 bg-white rounded-xl overflow-hidden'>
                        <img className="h-full w-full object-cover rounded-xl border-6 border-black " src={prop.elem.download_url} alt="" />
                    </div>
                    <h2>{prop.elem.author}</h2>
                </div>
            </a>
        </div>
    )
}

export default Card