import React from 'react'
import theme_pattern from '../../assets/theme_pattern.svg'
import mywork_data from '../../assets/mywork_data'
import './mywork.css'
import { split } from 'postcss/lib/list'
const Mywork = () => {
    return (
        <div className='my-work'>
            <div className='my-work-title'>
                <h1>My Works</h1>
                <img src={theme_pattern} alt="" />
            </div>
            <div className="my-work-projects">
                {mywork_data.map((project, item) => {
                    return (
                        <div key={item} className="my-work-project">
                            <img src={project.image} alt="" />
                            <div className="my-work-project-info">
                                <h2>{project.title}</h2>
                                <p className='my-work-project-category'>{project.category}</p>
                                <p className='my-work-project-status'>Status: {project.status}</p>
                                <p className='my-work-project-description'>{project.description} </p>
                                <div className="my-work-project-tech">
                                    {project.tech.map((tech_item, tech_index) => {
                                        return (
                                            <p key={tech_index}>{tech_item}</p>
                                        )
                                    })}
                                </div>
                                <div className="my-work-project-links">
                                    <a href={project.github}>Github</a>
                                    <a href={project.live}>Live</a>
                                </div>
                            </div>

                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default Mywork