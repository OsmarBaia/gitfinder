import "./Input.css"
export default function Input({value, onChange}) {
  return (
    <>
        <div className="input-container">
            <input type="text" name="usuário" placeholder="@username" value={value} onChange={onChange}/>
        </div>
    </>
  )
}