import styles from '../drawer.module.css';
import "./general.css";
import{ useState } from 'react';
import parse from 'html-react-parser';
import type { LocationData } from '../../../../utils/types';
import { ShowMoreButton } from '../../shared/buttons';
import { FiExternalLink } from "react-icons/fi";

interface DrawerTabProps {
    locationByName: LocationData | undefined;
}

export default function DrawerGeneralTab(props: DrawerTabProps) {
    const { locationByName } = props;

    const [ showCells, setShowCells ] = useState(false);
    const [ showNpcs, setShowNpcs ] = useState(false);

    const rawNotes = locationByName?.notes && locationByName?.notes !== "None" 
        ? locationByName?.notes
        : "<p>No description available.</p>";

    return (
        <div className={styles.Content}>
            <ul className={styles.ListContainer}>
                <div className={styles.ListContainerData}>
                    <li className={styles.LocationType}>
                        <span className={styles.ListLabel}>Type</span>
                        <span className={styles.ListItemText}>{locationByName?.locationType}, {locationByName?.locationCategory}</span>
                    </li>
                    <section className={styles.List} style={{ flexDirection: "column", gap: "0"}}>
                        <section style={{ display: "flex", gap: "0.5rem", alignItems: "center", marginBottom: "0.25rem"}}>
                            <span className={styles.ListLabel}>Cells</span>
                            {(locationByName?.cells?.length ?? 0) > 3 &&
                                <ShowMoreButton 
                                    showState={showCells} 
                                    setShowState={setShowCells} 
                                    textTrue={"Show less"}
                                    textFalse={"Show more"}
                                />
                            }
                        </section>
                        <ul className={styles.ListArray}>
                            {locationByName?.cells.slice(0, 3).map((cell) => (
                                <li key={cell.id} className={styles.ListArrayItem}>
                                    <span className={styles.ListItemText}>
                                        {cell.editorID} 
                                        {cell.gridX !== null && cell.gridY !== null &&
                                            ` (${cell.gridX}, ${cell.gridY})`
                                        }
                                    </span>
                                </li>))
                            }
                        </ul>
                        <div className={`list__extra ${showCells ? "expanded" : ""}`}>
                            <div className="list__extra-inner">
                                {locationByName?.cells.slice(3)?.map((cell) => (
                                    <li key={cell.id} className={styles.ListArrayItem}>
                                        <span className={styles.ListItemText}>
                                            {cell.editorID} 
                                            {cell.gridX !== null && cell.gridY !== null &&
                                                ` (${cell.gridX}, ${cell.gridY})`
                                            }
                                        </span>
                                    </li>
                                ))
                                }
                            </div>
                        </div>
                        
                    </section>
                </div>
                
                <div className={styles.ListContainerData}>     
                    
                    {(locationByName?.inhabitingNpcs?.length ?? 0) > 0 && 
                        <section className={styles.List} style={{ flexDirection: "column", gap: "0"}}>
                            <section style={{ display: "flex", gap: "0.5rem", alignItems: "center", marginBottom: "0.25rem"}}>
                                <span className={styles.ListLabel}>Inhabitants</span>
                                {(locationByName?.inhabitingNpcs?.length ?? 0) > 3 &&
                                    <ShowMoreButton 
                                        showState={showNpcs} 
                                        setShowState={setShowNpcs} 
                                        textTrue={"Show less"}
                                        textFalse={"Show more"}
                                    />
                                }
                            </section>
                            <ul className={styles.ListArray}>
                                {locationByName?.inhabitingNpcs.slice(0, 3)?.map((npc) => (
                                    <li key={npc.name} className={styles.ListArrayItem}>
                                        <span className={styles.ListItemText}>
                                            {npc.url !== "" ? (
                                                <a target="_blank" className="npc__link" href={npc.url}>
                                                    {npc.name}
                                                </a>
                                                ) : (
                                                    <span style={{ fontWeight: 600 }}>
                                                        {npc.name}
                                                    </span>
                                                )
                                            }
                                        </span>
                                    </li>
                                ))
                                }
                            </ul>
                            <div className={`list__extra ${showNpcs ? "expanded" : ""}`}>
                                <div className="list__extra-inner">
                                    {locationByName?.inhabitingNpcs.slice(3)?.map((npc) => (
                                        <li key={npc.name} className={styles.ListArrayItem}>
                                            <span className={styles.ListItemText}>
                                                {npc.url !== "" ? (
                                                    <a target="_blank" className="npc__link" href={npc.url}>
                                                        {npc.name}
                                                    </a>
                                                    ) : (
                                                        <span style={{ fontWeight: 600 }}>
                                                            {npc.name}
                                                        </span>
                                                    )
                                                }
                                            </span>
                                        </li>
                                    ))
                                    }
                                </div>
                            </div>
                        </section>
                    }
                    {/* {(locationByName?.inhabitants?.length ?? 0) > 0 && 
                        <li className={styles.List}>
                            <span className={styles.ListText}>Inhabitants</span>
                            <ul className={styles.ListArray}>
                                {locationByName?.inhabitants.map((inhabitant) => (
                                    <li key={inhabitant} className={styles.ListArrayItem}>
                                        <span className={styles.ListItemText}>{inhabitant}</span>
                                    </li>))}
                            </ul>
                        </li>
                    } */}
                </div>
                <div className={styles.ListContainerLinks}>
                    {locationByName?.relatedQuestName !== "None" ? 
                        (   <li className={styles.ListItemLink}>
                                <span className={styles.ListLabel}>Quest Link</span>                                                                                    
                                <a target="_blank" className={styles.ListItemLinkAnchor} href={locationByName?.relatedQuestUrl}>
                                    {locationByName?.relatedQuestName}
                                    <FiExternalLink className={styles.ListItemLink} size={21}/>
                                </a>
                                
                            </li>
                        ) :
                        (   <li className={styles.ListItemLink}>
                                <span className={styles.ListLabel}>Quest Link</span> 
                                <span className={styles.ListItemText} style={{ fontStyle: "italic" }}>
                                    No quest matched
                                </span>
                            </li>
                        )
                    }
                
                    {locationByName?.vikunjaLink !== "" ?
                        (   <li className={styles.ListItemLink}>
                                <span className={styles.ListLabel}>Vikunja Card</span>                                 
                                <a className={styles.ListItemLinkAnchor} target="_blank" style={{ fontWeight: 600 }} href={locationByName?.vikunjaLink}>
                                    <FiExternalLink className={styles.ListItemLinkIcon} size={21}/>
                                </a>                              
                            </li>
                        ) : 
                        (
                            <li className={styles.ListItemLink} style={{ fontStyle: "italic" }}>
                                <span className={styles.ListLabel}>Vikunja Link</span>
                                <span className={styles.ListItemText}>
                                    No claim card matched
                                </span>
                            </li>
                        ) 

                    }
                </div>
            </ul>

            <div className={styles.NotesContainer}>
                <section className={styles.Notes}>
                    <h2 className={styles.NotesTitle}>Notes</h2>
                    {/* <hr className={styles.NotesSeparator} /> */}
                    <article className={styles.NotesText}>
                        {parse(rawNotes)}
                    </article>
                </section>
            </div> 
        </div>
    )
};