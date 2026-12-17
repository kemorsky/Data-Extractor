import { useState } from "react";
import "./checkbox-group.css";
import Icons from "../shared/icons";
import { ShowMoreFiltersButton } from "../../components/shared/buttons";

type CheckboxProps = {
  title: string,
  options: string[];
  selected: string[] | boolean;
  counts: Record<string, number>;
  onToggle: (value: string) => void;
//   onOpen?: () => void;
};

export default function CheckboxGroup(props: CheckboxProps) {
    const [showTypes, setShowTypes] = useState(false);

    return (
        <fieldset className="checkbox-group">
            {/* <legend 
                className="checkbox-group__legend"
                // onClick={props.onOpen}
            >
                <span>{props.title}</span>
                
            </legend> */}
            <header className="checkbox-group__header">

                {/* <span className="checkbox-group__legend">{props.title.toUpperCase()}</span> */}
                {props.options.length > 3 ? (
                    <ShowMoreFiltersButton 
                        title={props.title}
                        showState={showTypes} 
                        setShowState={setShowTypes}
                        textTrue={"Show less"}
                        textFalse={"Show more"} 
                    />
                ) : (
                        <span className="checkbox-group__header__label">
                            {props.title?.toUpperCase()}
                        </span>
                    )
                }
            </header>
            {props.options.slice(0, 3).map(option => (
                <label key={option} 
                    className="checkbox-group__option"
                    style={{color: props.counts[option] === undefined ? "gray" : undefined}}
                >
                    <input  
                        type="checkbox"
                        className="checkbox-group__option__checkbox"
                        checked={Array.isArray(props.selected) ? props.selected.includes(option) : props.selected}
                        onChange={() => props.onToggle(option)}
                    />
                    <Icons text={option} width={24} height={24}/>
                    <span className="checkbox-group__option-text">
                        {props.counts[option] ?? 0}
                    </span>
                </label>
                ))
            }
            <div className={`checkbox-group__extra ${showTypes ? "expanded" : ""}`}>
                <div className="checkbox-group__extra-inner">
                    {props.options.slice(3).map(option => (
                        <label key={option} className="checkbox-group__option">
                            <input
                                type="checkbox"
                                className="checkbox-group__option__checkbox"
                                checked={
                                    Array.isArray(props.selected)
                                        ? props.selected.includes(option)
                                        : props.selected
                                }
                                onChange={() => props.onToggle(option)}
                            />
                            <Icons text={option} width={24} height={24} />
                            <span className="checkbox-group__option-text">
                                {props.counts[option] ?? 0}
                            </span>
                        </label>
                    ))}
                </div>
            </div>
        </fieldset>
    )
}