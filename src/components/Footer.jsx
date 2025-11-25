import styles from "./Footer.module.css";
export default function Footer({completedTodos,totalTodos}){
    return(
        <div className={styles.footer}>
            <span className={styles.items}>Completed todo tasks:{completedTodos}</span>
            <span className={styles.items}>Total todo tasks:{totalTodos}</span>
        </div>

    )
}