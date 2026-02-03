import './UserProfile.css'

const UserProfile = ({name,age,address}) => {
  return (
    <div className="user-card">
        <h1>This is User Profile.</h1>
        <p>Name: {name}</p>
        <p>Age: {age}</p>
        <p>Address: {address}</p>
    </div>
  )
}
export default UserProfile