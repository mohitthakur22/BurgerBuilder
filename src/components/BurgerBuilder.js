import React, { useState } from 'react';
import ControlPanel from './ControlPanel';
import './BurgerBuilder.css';

function BurgerBuilder() {
    const [ingredients, setIngredients] = useState({
        addedIngredients: [],
        counts: {
            salad: 0,
            bacon: 0,
            cheese: 0,
            meat: 0,
        },
    });

    const updateIngredients = (type, value) => {
        const { addedIngredients, counts } = ingredients;
        const newCounts = { ...counts, [type]: counts[type] + value };
        let newAddedIngredients;
        if (value < 0) {
            const indexToRemove = addedIngredients.lastIndexOf(type);
            if (indexToRemove >= 0) {
                newAddedIngredients = [...addedIngredients];
                newAddedIngredients.splice(indexToRemove, 1);
            }
        } else {
            newAddedIngredients = [...addedIngredients, type];
        }

        setIngredients({ addedIngredients: newAddedIngredients, counts: newCounts });
    };
    
    const addIngredient = (type) => {
        updateIngredients(type, 1)
    }

    const removeIngredient = (type) => {
        updateIngredients(type, -1)
    }

    const generateIngredientElements = () =>
        ingredients.addedIngredients.map((type, i) => (
            <div className={type} key={`${type}-${i}`}></div>
        ));

    return (
        <div>
            <div className="box my-4">
                <div className="bread-top">
                    <div className="seeds"></div>
                    <div className="seeds2"></div>
                </div>
                {ingredients.addedIngredients.length > 0 ? null : (
                    <div className='text-center' >
                        <p><b>Please Select Ingredients.</b></p>
                    </div>
                )}
                {generateIngredientElements()}
                <div className="bread-bottom"></div>
            </div>
            <ControlPanel
                addIngredient={addIngredient}
                removeIngredient={removeIngredient}
                ingredients={ingredients.counts}
                generateIngredientElements={generateIngredientElements}
            />
        </div>
    );
}

export default BurgerBuilder;
