import styled from "styled-components";
import { signOutAPI } from "../actions";
import { connect } from "react-redux";
import { MdWork } from "react-icons/md";
const Header=(props)=>{
    return (
        <Container>
            <Content>
                <Logo>
                    <a href="/home">
                    <img src="/images/home-logo.svg"></img>
                    </a>
                </Logo>
                <Search>
                    <div>
                        <input type="text" placeholder="Search"></input>
                    </div>
                </Search>
                <Nav>
                    <NavListWrap>
                        <NavList className="active">
                            <a>
                                <img src="/images/nav-home.svg"></img>
                                <span>Home</span>
                            </a>
                        </NavList>
                        <NavList>
                            <a>
                                <img src="/images/nav-network.svg"></img>
                                <span>My Network</span>
                            </a>
                        </NavList>
                        <NavList>
                            <a>
                                <img src="/images/nav-jobs.svg"></img>
                                <span>Jobs</span>
                            </a>
                        </NavList>
                        <NavList>
                            <a>
                                <img src="/images/nav-messaging.svg"></img>
                                <span>Messaging</span>
                            </a>
                        </NavList>
                        <NavList>
                            <a>
                                <img src="/images/nav-notifications.svg"></img>
                                <span>Notifications </span>
                            </a>
                        </NavList> 
                        <User>
                            <a>
                                <img src="/images/user.svg"></img>
                                <span>Me 
                                    <img src="/images/down-icon.svg"></img>
                                </span>
                                
                            </a>
                            
                            <SignOut onClick={()=>props.signOut()}>
                                <a>Sign Out</a>
                            </SignOut>
                        </User> 
                        <Work>
                            <a>
                                <span>
                                    Work
                                    <MdWork size={24} color="#70b5f9" />
                                </span>
                            </a>
                        </Work>
                    </NavListWrap>
                </Nav>
            </Content>
        </Container>
    );
};

const Container=styled.div`
background-color:white;
order-bottom:1px solid rgba(0,0,0,0.08);
left:0;
padding:0px 24px;
position:fixed;
top:0;
z-index:100;
width:100vw;
`;

const Content=styled.div`
display:flex;
align-itmes:center;
margin:0 auto;
min-height:100%;
max-width:1128px;
`;

const Logo=styled.span`
margin-right:8px;
font-size:0px;
`;

const Search=styled.div`
    opacity:1;
    flex-grow:1;
    position:relative;
    &>div{
    max-width:280px;
    input{
    border:none;
    box-shadow:none;
    background-color:#eef3f8; 
    width:218px;
    border-radius:2px;
    font-weight:400px;
    height:29px;
    border-color:blue;
    padding:2px 2px;
    margin:2px;
}
}
`;

const SignOut=styled.button`
position:absolute;
top:45px;
background:white;
border-radius:8px;
display:none;
transition-duration:100s;
`;

const Nav=styled.nav`
    margin-left:auto;
    display:block;

@media(max-width:768px){
    position:fixed;
    left:0;
    bottom:0;
    background:white;
    width:100%;
}
`;

const NavListWrap=styled.ul`
    display:flex;
    flex-wrap:nowrap;
    list-style-type:none;

    .active{
    span:after{
    content:"";
    transform:scaleX(1);
    border-bottom:2px solid green;
    bottom:0;
    left:0;
    position:absolute;
    transition:transform 3s ease-in-out;
    width:100%;
    }
    }
`;

const NavList=styled.li`
    display:flex;
    align-items:center;
a{
    align-items:center;
    background-color:transparent;
    display:flex;
    flex-direction:column;
    font-size:12px;
    font-weight:400px;
    justify-content:center;
    line-height:1.5;
    min-height:42px;
    min-width:80px;
    position:relative;
    text-decoration:none;
span{
    color:rgba(0,0,0,0.6);
    display:flex;
    align-items:center;
}
@media(max-width:768px){
min-width:70px;
}
}
&:hover,&:active{
a{
span{
color:rgba(0,0,0,0.9);
}
}
}
`;

const User=styled(NavList)`
a>img{
width:24px;
height:24px;
border-radius:50%;
}
span{
display:flex;
align-items:center;
}
&:hover{
${SignOut}{
align-items:center;
display:flex;
justify-content:center;
}
}
`;

const Work=styled(User)`
border-left:1px solid yellow`;

const mapStateToProps = (state) => {
    return {
        user:state.userState.user,
    };
  };

  const mapDispatchToProps=(dispatch)=>({
    signOut:()=>dispatch(signOutAPI()),
  })

  export default connect(mapStateToProps, mapDispatchToProps)(Header);