import axios from 'axios'

const instance=axios.create({
    baseURL:'http://tutorials.codebetter.in:7084',
    headers:{
        'Content-Type':'application/json',
    }
})

export default instance;