import type { LocationData } from '../../../../utils/types';
import styles from '../drawer.module.css';
import "./implementation.css";

interface DrawerTabProps {
    locationByName: LocationData | undefined;
}

export default function DrawerImplementationTab(props: DrawerTabProps) {
    const { locationByName } = props;

    console.log(locationByName)

    return (
        // <div className="betacomments-container">
        //     <header className="betacomments-container__header">
        //         <span className="betacomments-container__header__cell">
        //             Cell
        //         </span>
        //         {/* <span className="betacomments-container__header__cell">
        //             FormKey
        //         </span> */}
        //         <span className="betacomments-container__header__cell">
        //             Total Value
        //         </span>
        //         <span className="betacomments-container__header__cell">
        //             Markers
        //         </span>
        //     </header>
        
        //     {locationByName?.cells.map((cell) => (
        //         <article key={cell.id} className="betacomment">
        //             <span className="betacomment__cell">{cell.editorID}</span>
        //             {/* <span className="betacomment__cell">{betacomment.referenceFormKey}</span> */}
        //             <span className="betacomment__cell betacomment__cell__raw__ref">
        //                 {cell.loot.totalValue}
        //             </span>
        //             <article className="betacomment__cell">
                                
        //                 {cell.markers.idleMarkers.map((marker) => (
        //                     <article className="cell__container__content__row">
        //                         <span>{marker.markerEditorID}: </span>
        //                         <span>{marker.markerCount}</span>
        //                     </article>
        //                 ))}
        //             </article>
        //         </article>
        //     ))}
        // </div>
        <div className={styles.Content}>
            <div className={styles.ListContainerData}>
                <section style={{ display: "flex", flexDirection: "column", gap: "0.5rem", alignItems: "flex-start"}}>                    
                    {locationByName?.cells.map((cell) => (
                        <section key={cell.id} className="cell__container">
                            <span className="cell__container__header">{cell.editorID}</span>
                            <section className="cell__container__content">
                                <article className="cell__container__content__row">
                                    <span className={styles.ListLabel}>Total Loot Value</span>
                                    <span className="loot__cell__value">
                                        {cell.loot.totalValue}
                                    </span>
                                </article>
                                
                                <article className="cell__container__content__list">
                                    <span className={styles.ListLabel}>Markers</span>
                                
                                    {cell.markers.idleMarkers.map((marker) => (
                                        <article>
                                            <span>{marker.markerEditorID} </span>
                                            <span>{marker.markerCount}</span>
                                        </article>
                                    ))}
                                </article>
                            </section>
                           
                        </section>
                    ))}
                </section>
            </div>
        </div>
    )
};