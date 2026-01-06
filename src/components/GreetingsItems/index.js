import './index.css'

const GreetingsItem = props => {
  const {details} = props
  const {imageUrl, imageAltText} = details
  return (
    <>
      <li className="project-item-container">
        <img className="project-item-image" src={imageUrl} alt={imageAltText} />
      </li>
    </>
  )
}

export default GreetingsItem
