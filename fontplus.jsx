function fontplus({ face, size, color, backgroundColor, hasBackground, bold, italic, under, strike, text }) {
	let result;
	if (hasBackground == true) {
		result = (
			<div
				style={{
					fontFamily: face == undefined ? "Arial, sans-serif" : face,
					size: size == undefined ? "12px" : Number(size) + "px",
					color: color == undefined ? "#ffffff" : color,
				}}
			>
				{text}
			</div>
		)
	} else {
		result = (
			<div
				style={{
					fontFamily: face == undefined ? "Arial, sans-serif" : face,
					size: size == undefined ? "12px" : Number(size) + "px",
					color: color == undefined ? "#ffffff" : color,
					backgroundColor: backgroundColor == undefined ? "#000000" : backgroundColor,
				}}
			>
				{text}
			</div>
		)
	}
	if (bold == true) {
		result = (
			<b>
				{result}
			</b>
		)
	}
	if (italic == true) {
		result = (
			<i>
				{result}
			</i>
		)
	}
	if (under == true) {
		result = (
			<u>
				{result}
			</u>
		)
	}
	if (strike == true) {
		result = (
			<s>
				{result}
			</s>
		)
	}
	return result
}
