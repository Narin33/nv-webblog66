import Api from './Api'

export default {
    post (review) {
        return Api().post('review', review)
    },
    delete (reviewId) {
        return Api().delete(`review/${reviewId}`)
    }
}