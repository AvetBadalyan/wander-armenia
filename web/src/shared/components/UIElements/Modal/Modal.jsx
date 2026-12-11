import React, { useRef, useEffect } from "react";
import ReactDOM from "react-dom";
import { CSSTransition } from "react-transition-group";

import Backdrop from "../Backdrop/Backdrop";
import "./Modal.scss";

const ModalDialog = React.forwardRef((props, ref) => {
  const content = (
    <div
      ref={ref}
      className={`modal ${props.wide ? "modal--wide" : ""} ${
        props.className || ""
      }`}
      role="dialog"
      aria-modal="true"
      aria-label={props.header}
      // Lets the dialog itself receive focus when it opens.
      tabIndex={-1}
    >
      <header className="modal__header">
        <h2>{props.header}</h2>
      </header>
      <div
        className={`modal__body ${props.flush ? "modal__body--flush" : ""}`}
      >
        {props.children}
      </div>
      {props.footer && <footer className="modal__footer">{props.footer}</footer>}
    </div>
  );

  return ReactDOM.createPortal(content, document.getElementById("modal-root"));
});

const Modal = (props) => {
  const nodeRef = useRef(null);

  const { show, onClose } = props;

  // Escape closes the dialog. Tab is kept inside it, so keyboard users cannot
  // wander onto the page behind.
  useEffect(() => {
    if (!show) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose?.();
        return;
      }
      if (event.key !== "Tab" || !nodeRef.current) return;
      const focusable = nodeRef.current.querySelectorAll(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [show, onClose]);
  // Move focus into the dialog when it opens, and give it back to the button
  // that opened it when it closes.
  useEffect(() => {
    if (!show) return;
    const opener = document.activeElement;
    nodeRef.current?.focus();
    return () => opener?.focus?.();
  }, [show]);
  // Stop the page behind the dialog from scrolling underneath it.
  useEffect(() => {
    if (!show) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [show]);

  return (
    <>
      {show && <Backdrop onClick={onClose} />}
      <CSSTransition
        in={show}
        mountOnEnter
        unmountOnExit
        timeout={200}
        classNames="modal"
        nodeRef={nodeRef}
      >
        <ModalDialog {...props} ref={nodeRef} />
      </CSSTransition>
    </>
  );
};

export default Modal;
