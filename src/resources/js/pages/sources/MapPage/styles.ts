import styled from "styled-components";

export const PageContainer = styled.div`
    display: flex;
    background: #f5f5f5;
    margin: 20px;
    border-radius: 20px;
    overflow: hidden;
`;

export const MapCanvas = styled.div`
    border-top: 2px solid #999999;
    border-bottom: 2px solid #999999;
    border-right: 2px solid #999999;
    border-radius: 0 20px 20px 0;
    position: relative;
    width: calc(100vw - 300px);
    height: 800px;
    overflow: hidden;

    & > img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
    }
`;
