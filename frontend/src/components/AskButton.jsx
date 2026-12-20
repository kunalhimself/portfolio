export default function AskButton({ question, onClick }) {
  return (
    <button className="ask-btn" onClick={onClick}>
      <span className="ask-tag">[ASK KUNAL]</span>
      <span className="ask-btn-q">{question}</span>
    </button>
  )
}