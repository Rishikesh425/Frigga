function FormErrorPopup({ message, onClose }) {
	if (!message) return null

	return (
		<div className="form-error-popup-backdrop" role="presentation" onClick={onClose}>
			<div
				className="form-error-popup"
				role="alertdialog"
				aria-modal="true"
				aria-labelledby="form-error-popup-title"
				aria-describedby="form-error-popup-message"
				onClick={(event) => event.stopPropagation()}
			>
				<p id="form-error-popup-title" className="form-error-popup-title">Unable to save</p>
				<p id="form-error-popup-message" className="form-error-popup-message">{message}</p>
				<button type="button" className="hero-button form-error-popup-button" onClick={onClose}>
					OK
				</button>
			</div>
		</div>
	)
}

export default FormErrorPopup
