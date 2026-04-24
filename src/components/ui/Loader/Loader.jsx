import styles from "./Loader.module.css";
import {Transition} from '@headlessui/react';

const Loader = ({ isVisible }) => {
  return (
    <Transition 
      show={isVisible} 
      as="div" // 👈 ADD THIS LINE
      className={styles.root}
      enter="transition-opacity duration-300"
      enterFrom="opacity-0"
      enterTo="opacity-100"
      leave="transition-opacity duration-300"
      leaveFrom="opacity-100"
      leaveTo="opacity-0"
    >
      <div className={styles.loader}>
        <div className={styles.circle}></div>
        <div className={styles.circle}></div>
        <div className={styles.circle}></div>
      </div>
    </Transition>
  );
};


export default Loader;
