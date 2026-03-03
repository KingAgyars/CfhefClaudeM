import React from "react";
import Header from "./Components/Header";
import Input from "./Components/Input";
import { nanoid } from "nanoid";
import { Form } from "antd";
import { getRecipeFromGroq } from "./ai";
import Markdown from "react-markdown";
function PageLayout () {

const [ingredients , setIngredients] = React.useState([])
const [recipe, setRecipe] = React.useState('')
const [loading , setLoading] = React.useState(false)
const [form] = Form.useForm()



const mappedIngredients = ingredients.map(item => (
   <div className="listed-ingredients">
    <li key={item.id} >{item.ingredient}
         <button onClick={()=>remove(item.id)}>x</button>
    </li>
   
   </div>

  
))

function remove (values) {
     setIngredients(prevIngred => 
        prevIngred.filter(items => items.id !== values)
     )
       
}
 const onFinish = values => {
  setIngredients(prevIngred => [
    ...prevIngred, {
        id : nanoid(),
        ingredient : values.ingredients
    }
   
  ])
  form.resetFields()
   
};

const onFinishFailed = errorInfo => {
  console.log('Failed:', errorInfo);
};

async function recipeCall () {
 const IngredientNames = ingredients.map(item => item.ingredient)   
    setLoading(true)
    console.log(ingredients)
   try {const response = await getRecipeFromGroq(IngredientNames)
    setRecipe(response)
    
} catch (error) {
    console.log(error)
}finally{
    setLoading(false)
}
}

    return (

        <>
        <Header/>
        <div main-section>
            <Input
            onFinish = {onFinish}
            onFinishFailed = {onFinishFailed}
            form = {form}
            />
            <div className="ingred-section">
           {ingredients.length > 0 && <h1>Ingredients on Hand</h1>}
              <ul>
            {mappedIngredients}
              </ul>  
            </div>
            {ingredients.length > 5 && <div className="recipe-div">
                <h5>Ready for a recipe? Ask chef Claude 
                to get you one</h5>
                <button onClick={recipeCall}>Get Recipe</button>
            </div>}
               {loading && <div className="load-screen">
                  

                    <h1>Please wait.....</h1>

                </div>}
               { recipe && <div className="the-recipe">
                    <h1>Chef Claude Recommends : </h1>
                       <Markdown>
                      {recipe}
                       </Markdown>
                </div>}
        </div>
        </>
    )
}

export default PageLayout;