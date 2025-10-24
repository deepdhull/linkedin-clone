import styled from "styled-components";
import { connect } from "react-redux";
import signInAPI from "../actions";
import { Navigate } from "react-router-dom";
const Login=(props)=>{
    return(
        <Container>
            {props.user&&<Navigate to="/home"/>}
            <Nav>
                <a href="/">
                  <img src="/images/login-logo.svg"></img>
                </a>
                <div>
                    <Join>Join Now</Join>
                    <SignIn>Sign In</SignIn>
                </div>
            </Nav>
            <Section>
                <Hero>
                    <h1>Welcome to Dhull linkedIn</h1>
                    <img src="/images/login-hero.svg"></img>
                </Hero>
                <Form>
                    <Google onClick={()=>props.signIn()}>
                        <img src="/images/google.svg"></img>
                        Sign in with Google 
                    </Google>
                </Form>
            </Section>
        </Container>
    ) 
};

const Container=styled.div`
padding:0px;`;

const Nav=styled.nav`
    max-width:1128px;
    margin:auto;
    padding: 12px 0px 16px;
    display:flex;
    align-items:center;
    position:relative;
    justify-content:space-between;
    flex-wrap:nowrap;

&>a{
    width:135px;
    height:34px;

@media(max-width:768px){
        padding:0px 5px;
    }
 }`;

 const Join=styled.a`
 font-size:16px;
 padding:10px 12px;
 color:rgbs(0,0,0,0.6);
 margin-right:12px;
 border-radius:20%;
 text-decoration:none;
 &:hover{
   background-color:rgba(0,0,0,0.08);
   color:rgba(0,0,0,0.9);
   text-decoration:none; 
 }
 `;

 const SignIn=styled.a`
 border-radius:20%;
 transition-duration:150ms;
 line-height:40px;
 color:Blue;
 font-size:16px;
 padding:16px 10px;
 background-color:rgba(0,0,0,0.08);
 &:hover{
 background-color:yellow;
 color:red;
 }
 `;

 const Section=styled.section`
 display:flex;
 align-content:start;
 min-height:700px;
 padding-bottom:138px;
 padding-top:40px;
 pading:60px 0px;
 position:relative;
 flex-wrap:wrap;
 width:100%;
 max-width:1128px; 
 align-items:center;
 margin:auto;

 @media(max-width:768px){
 flex-wrap:wrap;
 margin:auto;
 min-height:0px;
 }
 `;

 const Hero=styled.div`
 width:100%;
 &>h1{
    width:50%;
    padding-bottom:0px;
    font-size:56px;
    color:#2977c9;
    font-weight:200;
    line-height:70px;
 @media(max-width:768px){
    text-align:center;
    font-size:20px; 
    line-height:2px;
    width:100%;
 }
 }
 &>img{
    width:700px;
    height670px;
    position:absolute;
    bottom:-2px;
    right:-150px;

@media(max-width:768px){
top:230px;
width:initial;
height:initial;

}

 }
 `;

 const Form=styled.div`
 margin-top:100px;
 width:408px;
 @media(max-width:768px){
 margin-top:20px;
 }
 `;

 const Google=styled.button`
display:flex;
align-items:center;
justify-content:center;
background-color:#fff;
height:56px;
width:100%;
border-radius:28px;
vertical-align:middle;
z-index:0;
transition-duration:167ms;
font-size:20px;
color:rgba(0,0,0,0.6);
&:hover{
background-color:green;
font-color:rgba(0,0,0,0.9);
}
`;

const mapStateToProps = (state) => {
    return {
        user:state.userState.user,
    };
  };
  
  const mapDispatchToProps = (dispatch) => ({
    signIn: () => dispatch(signInAPI()),
  });
  
  export default connect(mapStateToProps, mapDispatchToProps)(Login);

