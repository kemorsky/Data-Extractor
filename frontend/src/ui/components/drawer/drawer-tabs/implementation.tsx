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
        <div className={styles.Content}>
            <div className={styles.ListContainerData}>
                <section style={{ width: "100%", display: "flex", flexDirection: "column", gap: "0.5rem", alignItems: "flex-start"}}>                    
                    {locationByName?.cells.map((cell) => (
                        <section key={cell.id} className="cell__container">
                            <span className="cell__container__header">{cell.editorID}</span>
                            <section className="cell__container__content">
                                <article className="cell__container__content__row">
                                    <span className={styles.ListLabel} style={{width: "5rem"}}>Total Loot Value</span>
                                    <span className="loot__cell__value">
                                        {cell.loot.totalValue}
                                    </span>
                                </article>
                                
                                {cell.markers.idleMarkers.length > 0 && (
                                    <article className="cell__container__content__list">
                                        <span className={styles.ListLabel} style={{width: "5rem"}}>Markers</span>
                                    
                                        <article className="cell__container__content__list__markers__row">
                                            {cell.markers.idleMarkers.map((marker) => (
                                                <article className="cell__container__content__list__row">
                                                    <span className="marker__editorID">{marker.markerEditorID} </span>
                                                    <span className="marker__count">({marker.markerCount})</span>
                                                </article>
                                            ))}
                                        </article>
                                    </article>
                                )}
                            </section>
                           
                        </section>
                    ))}
                </section>
            </div>
        </div>
    )
};