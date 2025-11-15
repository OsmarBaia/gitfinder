import './Profile.css'

export default function Profile({ user, avatar_url, name, bio }){
    return(<>
          <hr/> 
          <div className='profile-container'>
            <img className='profile-photo' src={avatar_url} alt="GitHub Profile Pic" />
            <h3 className='profile-name'>{name}</h3>
            <h5 className='profile-username'>@{user || ''}</h5>
            <p className='profile-description'>{bio}</p>
          </div>
        </>
    )
}