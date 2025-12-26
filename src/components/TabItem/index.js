import './index.css'

const TabItem = props => {
  const {tabDetails, updatedTabsList} = props
  const {tabId, displayText} = tabDetails
  const onClickTabitem = () => {
    updatedTabsList(tabId)
  }

  return (
    <li className="tab-item-container ">
      <button type="button" className="tab-btn" onClick={onClickTabitem}>
        {displayText}
      </button>
    </li>
  )
}

export default TabItem
