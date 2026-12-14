import "./buttons.css";
import { useState } from "react";

import { FiCopy } from "react-icons/fi";
// import { HiOutlineTableCells } from "react-icons/hi2";
// import { BsCardImage } from "react-icons/bs";
import Cards from "../../../assets/icons/cards-icon.svg";
import Rows from "../../../assets/icons/rows.svg";
import ChevronUp from "../../../assets/icons/chevron-up.svg";
import ChevronDown from "../../../assets/icons/chevron-down.svg";

interface ButtonProps {
    title?: string;
    textTrue?: string,
    textFalse?: string;
    onClick?: () => void
    style?: React.CSSProperties
    showState?: boolean;
    setShowState?: (value: React.SetStateAction<boolean>) => void;
}

interface CopyButtonProps {
    text: string;
}

export function CardsButton(props: ButtonProps) {
    return (
        <button className="location-card__container-view__cards__btn" onClick={props.onClick} style={props.style}>
            <img src={Cards} className="location-card__container-view__cards__btn__icon"/>
            {/* <BsCardImage className="location-card__container-view__cards__btn__icon" /> */}
        </button>
    )
}

export function TableButton(props: ButtonProps) {
    return (
        <button className="location-card__container-view__table__btn" onClick={props.onClick} style={props.style}>
            <img src={Rows} className="location-card__container-view__table__btn__icon"/>
            {/* <HiOutlineTableCells className="location-card__container-view__table__btn__icon"/> */}
        </button>
    )
}                        

export function ClearButton(props: ButtonProps) {
    return (
        <button 
            type="reset"
            className="clear-btn"
            onClick={props.onClick}
        >
            Clear
        </button>
    )
}

export function ShowMoreButton(props: ButtonProps) {
    return (
        <button 
            className="show-more-btn"
            type="button"
            onClick={() => props.setShowState?.(!props.showState)}
        >
            <span className="show-more-btn__text">{props.showState ? `${props.textTrue}` : `${props.textFalse}` }</span>
            <img width={14} src={props.showState ? ChevronUp :  ChevronDown } />
        </button>
    )
}

export function ShowMoreFiltersButton(props: ButtonProps) {
    return (
        <button 
            className="show-more-filters-btn"
            type="button"
            onClick={() => props.setShowState?.(!props.showState)}
        >
            {/* <span className="show-more-btn__text">{props.showState ? `${props.textTrue}` : `${props.textFalse}` }</span> */}
            <span className="show-more-filters-btn__text">{props.title?.toUpperCase()}</span>
            <img className="show-more-filters-btn__icon" width={24} src={props.showState ? ChevronUp :  ChevronDown } />
        </button>
    )
}

export function CopyButton(props: CopyButtonProps) {
    const [ copied, setCopied ] = useState(false);

    const handleCopy = () => {
        try {
            navigator.clipboard.writeText(props.text);
            setCopied(true);

            setTimeout(() => {
                setCopied(false)
            }, 2000);
        } catch (err) {
            console.error('Failed to copy: ', err);
        }
    }

    return (
        <button 
            className="copy-btn"
            type="button"
            onClick={() => handleCopy()}
        >
            <FiCopy />
            Copy
            

            {copied && (
                <span className="tooltip">Copied!</span>
            )}
        </button>
    )
}