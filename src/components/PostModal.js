import styled from "styled-components";
import { useState } from "react";
import React from "react";
import ReactPlayer from "react-player";
import { connect  } from "react-redux";
import firebase from "firebase";
import { postArticleAPI } from "../actions";
import { BiImageAdd } from "react-icons/bi";
import { FaVideo } from "react-icons/fa";
import { FaRegCommentDots } from "react-icons/fa";
import { AiOutlineClose } from "react-icons/ai";

const PostModal = ({ showModal, handleClick ,...props}) => {
  const [editorText, setEditorText] = useState("");
  const [shareImage,setShareImage]=useState(""); 
  const [videoLink,setVideoLink]=useState("");
  const [assetArea,setAssetArea]=useState("");

  const handleChange=(e)=>{
    const image=e.target.files[0];

    if(image===" "||image===undefined){
        alert(`not an image,the file is ${typeof image}`);
        return;
    }
    setShareImage(image);
  };

  const switchAssetArea=(area)=>{
    setShareImage("");
    setVideoLink("");
    setAssetArea(area);
  };
  const postArticle=(e)=>{
    console.log("ghhgfghhg");
    e.preventDefault();
    if(e.target!==e.currentTarget){
       
    return;
 } 
 const payload={
    image:shareImage,
    video:videoLink,
    user:props.user,
    description:editorText,
    timestamp:firebase.firestore.Timestamp.now(), 
 }

 props.postArticle(payload);
 reset(e);
  }
  const reset = (e) => {
    setEditorText("");
    setShareImage("");
    setVideoLink("");
    setAssetArea("");
    handleClick(e);
  };

  return (
    <>
      {showModal === "open" && (
        <Container>
          <Content>
            <Header>
              <h2>Create a Post</h2>
              <button onClick={reset}>
              <AiOutlineClose size={22} color="#555" />
              </button>
            </Header>

            <SharedContent>
              <UserInfo>
                {props.user.photoURL?<img src="props.user.photoURL"/>:<img src="./images/user.svg" alt="info" />}
                <span>Name</span>
              </UserInfo>

              <Editor>
                <textarea
                  value={editorText}
                  onChange={(e) => setEditorText(e.target.value)}
                  placeholder="Write about you my friend"
                  autoFocus={true}
                />
                {assetArea==="image"?<UploadImage>
                    <input type="file"
                    accept="image/gif,image/jpeg,image/png"
                    name="image"
                    id="file"
                    style={{display:"none"}}
                    onChange={handleChange}
                    />
                    <p>
                        <label htmlFor="file">Select an image to share</label>
                    </p>
                    {shareImage&&<img src={URL.createObjectURL(shareImage)}/>}
                    </UploadImage>
                    :
                    assetArea==="media"&&
                    <>
                    <input
                    type="text"
                    placeholder="Enter video URL (YouTube, Vimeo, etc.)"
                    value={videoLink}
                    onChange={(e) => setVideoLink(e.target.value)}
                  />

                  {videoLink && (
                    <ReactPlayer
                      url={videoLink}
                      width="100%"
                      height="300px"
                      controls={true}
                    />
                  )}
                    </> 
}
              </Editor>
            </SharedContent>

            <ShareCreation>
              <AttachAssets>
                <AssetButton onClick={()=>switchAssetArea("image")}>
                <BiImageAdd size={22} color="#70B5F9" />
                </AssetButton>
                <AssetButton onClick={()=>switchAssetArea("media")}>
                <FaVideo size={22} color="#7FC15E" />
                </AssetButton>
              </AttachAssets>

              <ShareComment>
                <AssetButton>
                <FaRegCommentDots size={20} color="#878787" />
                </AssetButton>
              </ShareComment>

              <PostButton disabled={!editorText?true:false}
                 onClick={(event)=>postArticle(event)}
              >Post</PostButton>
            </ShareCreation>
          </Content>
        </Container>
      )}
    </>
  );
};

// styled-components remain the same
const Container = styled.div`
  position: fixed;
  top: 0;
  bottom: 0;
  right: 0;
  left: 0;
  z-index: 7777;
  color: black;
  background-color: rgba(0, 0, 0, 0.8);
`;

const Content = styled.div`
  width: 100%;
  max-width: 552px;
  background-color: white;
  max-height: 90%;
  overflow: initial;
  border-radius: 5px;
  position: relative;
  display: flex;
  flex-direction: column;
  top: 32px;
  margin: 0 auto;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.15);
  font-size: 16px;
  line-height: 1.5;
  color: rgba(0, 0, 0, 0.6);
  font-weight: 400;

  button {
    height: 40px;
    width: 40px;
    min-width: auto;
    color: rgba(0, 0, 0, 0.15);

    svg,
    img {
      pointer-events: none;
    }
  }
`;

const SharedContent = styled.div`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  overflow-y: auto;
  vertical-align: baseline;
  background: transparent;
  padding: 8px 12px;
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  padding: 12px 24px;

  svg,
  img {
    width: 48px;
    height: 48px;
    background-clip: content-box;
    border: 2px solid transparent;
    border-radius: 50%;
  }

  span {
    font-weight: 600;
    font-size: 16px;
    line-height: 1.5;
    margin-left: 5px;
  }
`;

const ShareCreation = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 12px 24px 12px 16px;
`;

const AssetButton = styled.button`
  display: flex;
  align-items: center;
  height: 40px;
  min-width: auto;
  color: rgba(0, 0, 0, 0.5);
`;

const AttachAssets = styled.div`
  display: flex;
  align-items: center;
  padding-right: 8px;

  ${AssetButton} {
    width: 40px;
  }
`;

const ShareComment = styled.div`
  padding-left: 8px;
  margin-right: auto;
  border-left: 1px solid rgba(0, 0, 0, 0.15);

  ${AssetButton} {
    svg {
      margin-right: 5px;
    }
  }
`;

const PostButton = styled.div`
  min-width: 60px;
  border-radius: 20px;
  padding-left: 16px;
  padding-right: 16px;
  padding-top: 10px;
  border: 1px solid rgba(0, 0, 0, 0.15);
  color: white;
  background: #004182;

  &:hover {
    background: red;
  }
`;

const Editor = styled.div`
  padding: 12px 24px;

  textarea {
    width: 100%;
    min-height: 100px;
    resize: none;
  }

  input {
    width: 100%;
    height: 35px;
    font-size: 16px;
    margin-bottom: 20px;
  }
`;


const UploadImage=styled.div`
text-align:center;
img{
width:100%;
}
`;

const mapStateToProps = (state) => {
    return {
        user:state.userState.user,
    };
  };
  
  const mapDispatchToProps = (dispatch) => ({
    postArticle:(payload)=>{dispatch(postArticleAPI(payload))}
  });
  
  export default connect(mapStateToProps, mapDispatchToProps)(PostModal);
