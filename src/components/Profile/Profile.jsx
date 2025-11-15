import './Profile.css'

export default function Profile(){
    return(
    <>
        <div className='profile-container'>
          <img className='profile-photo' src="" alt="GitHub Profile Pic" />
          <h3 className='profile-name'>Osmar Baia</h3>
          <h5 className='profile-username'>@osmarbaia</h5>
          <p className='profile-description'>Full stack dev</p>
        </div>
    </>
    )
}