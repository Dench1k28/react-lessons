import {useDispatch} from "react-redux";
import {useAppSelector} from "../redux/store.ts";
import {useEffect} from "react";
import {userActions} from "../redux/slices/UserSlice.ts";
import {postAction} from "../redux/slices/PostSlice.ts";
import {commentActions} from "../redux/slices/CommentSlice.ts";

export const ComplexPage = ()=> {

    const dispatch = useDispatch();
    const {commentStoreSlice:{comments},useStoreSlice:{users},postStoreSlice:{posts}} = useAppSelector(state => state);


    useEffect(()=>{
        if(!users.length){
            dispatch(userActions.loadUsers());
        }
        if(!posts.length){
            dispatch(postAction.loadPosts());
        }
        if(!comments.length){
            dispatch(commentActions.loadComments());
        }

    })
    return (
        <></>
    )
}