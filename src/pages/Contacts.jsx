import React, { useContext } from 'react';
import { NameContext } from '../Hooks/NameContext';

const Contact = () => {

    const { data } = useContext(NameContext);

    return (
        <div>
            <h1>Name: {data}</h1>
        </div>
    );
};

export default Contact;