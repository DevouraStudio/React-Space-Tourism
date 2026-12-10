import { useImperativeHandle, useRef } from "react"
import { createPortal } from "react-dom"

import classes from "./OverlayModal.module.css"

import CloseIcon from "../../assets/icons/icon-close.svg"

export default function OverlayModal({ children, ref }) {
	const dialog = useRef()

	useImperativeHandle(ref, () => {
		return {
			expose: function () { dialog.current.showModal() },
			close: function () { dialog.current.close() }
		}
	})

	const handleClick = (event) => {
		if (event.target === event.currentTarget) {
			dialog.current.close()
		}
	}

	return createPortal(
		<dialog className={`w-[254px] max-h-none h-dvh max-md:open:flex flex-col items-end gap-[48px] ps-[32px] bg-custom-dark-blue/15 backdrop-blur-[80px] ms-auto ${classes["overlay-menu-dialog"]}`} ref={dialog} onClick={handleClick} aria-label="Navigation menu">
			<div className="w-full py-[32px] flex flex-col justify-center">
				<form method="dialog" className="size-full pe-[24px] flex justify-end">
					<button className="w-[24px] h-[21px]" aria-label="Close navigation">
						<img src={CloseIcon} alt="" className="size-[19.09px]" />
					</button>
				</form>
			</div>
			{children}
		</dialog>, document.getElementById("overlay-menu")
	)
}