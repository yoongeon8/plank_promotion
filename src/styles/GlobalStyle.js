import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
  *{
    margin:0;
    padding:0;
    box-sizing:border-box;
  }

  body{
    font-family: 'Pretendard', sans-serif;
    background:#F7F7F5;
    color:#222;
    overflow-x:hidden;
  }

  a{
    text-decoration:none;
    color:inherit;
  }

  button{
    border:none;
    cursor:pointer;
    font-family:inherit;
  }
`;  

export default GlobalStyle;