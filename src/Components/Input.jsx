import { Button, Checkbox, Form, Input } from 'antd';


function InputIngredients (props) {

    const stylesInput = {

        padding : '12px',
        width   : '100%',
        fontFamily : 'boldonse'
    }
        
    const stylesButton = {

        padding : '12px',
        backgroundColor : 'black',
        fontFamily : 'boldonse',
        width      :  '70%',
        margin :   '0 auto'
    }

const formstyle = {
    width : '100%',
    display : 'flex',
    flexDirection: 'column',
    justifyContent : 'center',
    flexShrink : 0,
  

}

       

 
    return (

        <>
          <div className='myInput'>
            <Form  form={props.form} style={formstyle} onFinish={props.onFinish} onFinishFailed={props.onFinishFailed}>
    
    <Form.Item
            name="ingredients"
            rules={[{ required: true, message: 'Please type an Ingredient' }]}
             >
             <Input 
             placeholder='eg pepper, onions'
             style={stylesInput}
             />
    </Form.Item>
    <Form.Item style={{ textAlign: "center" }} label={null}>
            <Button type="primary" htmlType="submit" style={stylesButton}>
                + Add Ingredients
            </Button>
    </Form.Item>




            </Form>
          </div>
        </>
    )
}

export default InputIngredients;