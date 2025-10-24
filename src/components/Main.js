import styled from "styled-components";
import PostModal from './PostModal'
import { useState,useEffect } from "react";
import { connect } from "react-redux";
import { getArticlesAPI } from "../actions";
import { MdPhotoCamera, MdVideocam, MdEvent, MdArticle } from "react-icons/md";
import { AiOutlineLike, AiOutlineComment, AiOutlineShareAlt } from "react-icons/ai";
import { RiSendPlaneLine } from "react-icons/ri";
import sample from "../constants";  // default import
import { MdPostAdd } from "react-icons/md";


const Main=(props)=>{
    const [showModal,setShowModal]=useState("close");
    useEffect(()=>{
        props.getArticles();
    },[])
    const   handleClick=(e)=>{
        e.preventDefault();
        if(e.target!==e.currentTarget){
            return;
        }
        switch(showModal){
            case "open":
                setShowModal("close");
                break;

            case "close":
                setShowModal("open");
                break;

             default:
                setShowModal("close"); 
                break;
        }
    }
    return(
        <>
        
        <Container>
            <ShareBox>
            <div>
                
                <MdPostAdd size={24} color="#70b5f9" />
                <button onClick={handleClick}>Start a post</button>
            </div>

            <div>
                <button>
                <MdPhotoCamera size={24} color="#70b5f9" /> 
                    <span>Photo</span>
                </button>

                <button>
                <MdVideocam size={24} color="#70b5f9" /> 
                    <span>Video</span>
                </button>

                <button>
                <MdEvent size={24} color="#70b5f9" /> 
                    <span>Event</span>
                </button>

                <button>
                <MdArticle size={24} color="#70b5f9" /> 
                    <span>Write Article</span>
                </button>
            </div>    
            </ShareBox>
           
            <Content>
  {props.loading && <img alt="loading" src="/images/loading.gif" />}

  {sample.map((item) => (
    <Article key={item.title}>
      <SharedActor>
        <a>
          <img src="/images/mountain.jpeg" alt="actor"/>
          <div>
            <span>{item.title}</span>
            <span>{item.info}</span>
            <span>{item.date}</span>
          </div>
        </a>
        <button>
          <img src="/images/linkedin.png" alt="linkedin"/>
        </button>
      </SharedActor>

      <Description>{item.info}</Description>

      <SharedImg>
        <a>
          <img src="/images/mountain.jpeg" alt="shared"/>
        </a>
      </SharedImg>

      <SocialCounts>
        <li>
          <button style={{ border: "none", background: "transparent", display: "flex", alignItems: "center", cursor: "pointer" }}>
            <AiOutlineLike size={20} color="#666" />
            <span>11</span>
          </button>
        </li>
        <li>
          <AiOutlineComment size={20} color="#666" />
          <span>Comments</span>
        </li>
      </SocialCounts>

      <SocialIcons>
        <button style={{ border: "none", background: "transparent", display: "flex", alignItems: "center", cursor: "pointer" }}>
          <AiOutlineLike size={20} color="#666" />
          <span>Like</span>
        </button>
        <button style={{ border: "none", background: "transparent", display: "flex", alignItems: "center", cursor: "pointer" }}>
          <AiOutlineComment size={20} color="#666" />
          <span>Comments</span>
        </button>
        <button style={{ border: "none", background: "transparent", display: "flex", alignItems: "center", cursor: "pointer" }}>
          <AiOutlineShareAlt size={20} color="#666" />
          <span>Share</span>
        </button>
        <button style={{ border: "none", background: "transparent", display: "flex", alignItems: "center", cursor: "pointer" }}>
          <RiSendPlaneLine size={20} color="#666" />
          <span>Send</span>
        </button>
      </SocialIcons>
    </Article>
  ))}
</Content>

            <PostModal showModal={showModal} handleClick={handleClick}/>
        </Container>
        </>
    );
};

const Container=styled.div`
grid-area:main;
`;

const CommonCard=styled.div`
text-align:center;
overflow:hidden;
margin-bottom:8px;
background-color:#fff;
border-radius:5px;
position:relative;
border:none;
`;

const ShareBox=styled(CommonCard)`
display:flex;
flex-direction:column;
color:#958b7b;
margin:0 0 8px;
background:white;

div{
    button{
        outline:none;
        color:rgba(0,0,0,0.6);
        font-size:14px;
        line-height:1.5;
        min-height:48px;
        background:transparent;
        border:none;
        display:flex;
        align-items:center;
        font-weight:600;
    }
        &:first-child{
        display:flex;
        align-items:center;
        padding:8px 16px 0xp 16px;
        img{
            width:48px;
            border-radius:50%;
            margin-right:8px;
        }
            button{
            margin:4px 0px;
            flex-grow:1;
            border-radius:35px;
            padding-left:16px;
            border:1px solid rgba(0,0,0,0.15);
            background-color:white;
            text-align:left;
            }
        }
            &:nth-child(2){
                display:flex;
                flex-wrap:wrap;
                justify-content:space-around;
                pading-bottom:4px;
               button{
                img{
                    margin:0px 4px 0 -2px;
                }
                    span{
                        color:#70b5f9;
                    }
               } 
            }
}
`;

const Article=styled(CommonCard)`
    padding:0;
    margin: 0 0 8px;
    overflow:visible;
`;

const SharedActor=styled.div`
flex-wrap:nowrap;
padding:12px 6px;
margin-bottom:8px;
align-items:center;
display:flex;
    a{
        margin-right:12px;
        flex-grow:1;
        overflow:hidden;
        display:flex;
        img{
            height:48px;
            width:48px;
        }
            div{
                display:flex;
                flex-direction:column;
                flex-grow:1;
                mergin-left:8px;
                overflow:hidden;
                span{
                    text-align:left;
                    &:first-child{
                        font-size:14px;
                        font-weight:700;
                        color:rgba(0,0,0,1);
                    }
                    &:nth-child(n+1){
                        font-size:12px;
                        color:rgba(0,0,0,0.6);
                    }
                }
            }
    }
            button{
                position:absolute;
                right:12px;
                top:3px;
                border:none;
                outline:none;
                background:transparent;
            }
`;

const Description=styled.div`
    padding:0px 16px;
    overflow:hidden;
    color:rgba(0,0,0,0.9);
    font-size:14px;
    text-align:left;
`;

const SharedImg=styled.div`
    margin-top:8px;
    width:100%;
    display:block;
    position:relative;
    background-color:#f9fafb;
    img{
        object-fit:contain;
        width:100%;
        height:100%;
    }
`;

const SocialCounts=styled.ul`
line-height:1.3;
display:flex;
align-items:center;
justify-content:center;
align-items:flex-start;
overflow:auto;
margin:0px 16px;
padding:8px 0px;
border-bottom:1px solid red;
list-style:none;
li{
margin-right:5px;
font-size:12px;
button{
display:flex;
}
}
`;

const SocialIcons=styled.div`
align-items:center;
display:flex;
justify-content:space-between;
margin:0;
min-height:40px;
padding:4px 8px;
button{
display:inline-flex;
align-items:center;
padding:8px;
color:blue;
@media(max-width:768px){
span{
margin-left:8px; 
}
}
}`;

const Content=styled.div`
text-align:center;
&>img{
    width:30px;
}
`;

const mapStateToProps = (state) => ({
    loading: state.articleState ? state.articleState.loading : false,
    user: state.userState ? state.userState.user : null,
    articles:state.articleState.articles,
});

const mapDispatchToProps = (dispatch) => ({
    getArticles: () => dispatch(getArticlesAPI()),
});

export default connect(mapStateToProps, mapDispatchToProps)(Main);
