import './Loading.css'

export function Loading () {
    return (
        <div>
            <div className="loading"></div>
            <div className='loading__text'>
                <div className="loader"></div>
                <h1>загрузка</h1> 
            </div>
        </div>
    )
}