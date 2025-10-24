import styled from "styled-components";
import Leftside from "./Leftside";
import Rightside from "./Rightside";
import Main from "./Main";
import { connect } from "react-redux";
import { Navigate } from "react-router-dom";

const Home=(props)=>{
    return(
        <Container>
            {!props.user&& <Navigate to="/"/>}
            <Layout>
                <Leftside/>
                <Main/>
                <Rightside/>
            </Layout>
        </Container>
    );
}; 

const Container=styled.div`
    padding-top:10px;
    max-width:100%;
`;
const Section=styled.section`
    min-height:50px;
    padding:16px 0px;
    box-sizing:content-box;
    text-align:center;
    display:flex;
    text-decoration:underline;
    justify-content:center;
h5{
    color:Blue;
    font-size:14px;
}
p{
    font-size:14px;
    color:green;
}

@media(max-width:768px){
    flex-direction:column;
    padding 0px 5px;
}
`;
const Content=styled.div`
    max-width:1128px;
    margin-right:auto;
    margin-left:auto;
`;

const Layout=styled.div`
    display:grid;
    grid-template-areas:"leftside main rightside";
    grid-template-columns:minmax(0,5fr) minmax(0,12fr) minmax(300px,7fr);
    column-gap:25px;
    row-gap:25px;
    margin:25px 0px;
@media(max-width:768px){
    display:flex;
    flex-direction:column;
    padding:0px 5px;
}
`;
const mapStateToProps = (state) => {
    return {
        user:state.userState.user||null,
    };
  };

export default connect(mapStateToProps)(Home);