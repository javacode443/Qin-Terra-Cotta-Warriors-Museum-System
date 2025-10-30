// pages/edit/edit.js
const {
detail,
option,
update,
add,
list,
follow,
faceMatch,
session,
rubbish,
baiduIdentify
} = require("../../api/index.js")

const des = require('../../utils/des.js')
const utils = require("../../utils/index.js")

Page({

/**
* 页面的初始数据
*/
data: {
    imgIcon: "../../static/upload.png",
editStatus: false,
baseURL:'',
sessionReadArr:[],

detailList: null,
id: "",
cross:"",
ruleForm:{},
userid:getApp().globalData.userInfo.id,
userInfo:getApp().globalData.userInfo,
ro:{
},

piaobianhao:"",
bowuguanmingcheng:"",
jiage:"",
jianzaoshijian:"",
diliweizhi:"",
zhandimianji:"",
fajueshijian:"",
zhuyaojiegou:"",
wenwushuliang:"",
wenwutedian:"",
yonghuzhanghao:"",
yonghuxingming:"",
goupiaoshijian:"请选择时间",
showgoupiaoshijian:false,
},


/**
* 生命周期函数--监听页面加载
*/
async onLoad(options) {
let userid
if (options.id) {
this.setData({
editStatus: true
})


}
if(!this.data.userid){
let nowTable = wx.getStorageSync("nowTable");
const res = await session(nowTable)
getApp().globalData.userInfo=res?.data
userid = res?.data.id
}
let baseURL =wx.getStorageSync('baseURL') + '/'
const id = getApp().globalData.detailId
this.setData({
userid,
refid:id,
baseURL
})
//人脸识别


let  ro=this.data.ro
if(options?.cross){
var obj = wx.getStorageSync('crossObj');

for (var o in obj){

if(o=='piaobianhao'){
            this.setData({
                            piaobianhao: obj[o],
        })
        ro.piaobianhao = true;
    continue;
}else{
            this.setData({
                piaobianhao: this.getUUID(),
        })
    }


if(o=='bowuguanmingcheng'){
            this.setData({
                            bowuguanmingcheng: obj[o],
        })
        ro.bowuguanmingcheng = true;
    continue;
}else{
    }


if(o=='jiage'){
            this.setData({
                            jiage: obj[o],
        })
        ro.jiage = true;
    continue;
}else{
    }


if(o=='jianzaoshijian'){
            this.setData({
                            jianzaoshijian: obj[o],
        })
        ro.jianzaoshijian = true;
    continue;
}else{
    }


if(o=='diliweizhi'){
            this.setData({
                            diliweizhi: obj[o],
        })
        ro.diliweizhi = true;
    continue;
}else{
    }


if(o=='zhandimianji'){
            this.setData({
                            zhandimianji: obj[o],
        })
        ro.zhandimianji = true;
    continue;
}else{
    }


if(o=='fajueshijian'){
            this.setData({
                            fajueshijian: obj[o],
        })
        ro.fajueshijian = true;
    continue;
}else{
    }


if(o=='zhuyaojiegou'){
            this.setData({
                            zhuyaojiegou: obj[o],
        })
        ro.zhuyaojiegou = true;
    continue;
}else{
    }


if(o=='wenwushuliang'){
            this.setData({
                            wenwushuliang: obj[o],
        })
        ro.wenwushuliang = true;
    continue;
}else{
    }


if(o=='wenwutedian'){
            this.setData({
                            wenwutedian: obj[o],
        })
        ro.wenwutedian = true;
    continue;
}else{
    }


if(o=='yonghuzhanghao'){
            this.setData({
                            yonghuzhanghao: obj[o],
        })
        ro.yonghuzhanghao = true;
    continue;
}else{
    }


if(o=='yonghuxingming'){
            this.setData({
                            yonghuxingming: obj[o],
        })
        ro.yonghuxingming = true;
    continue;
}else{
    }


if(o=='goupiaoshijian'){
            this.setData({
                            goupiaoshijian: obj[o],
        })
        ro.goupiaoshijian = true;
    continue;
}else{
    }

}
let  statusColumnName=wx.getStorageSync('statusColumnName');
statusColumnName=statusColumnName.replace('[',"").replace(']',"");
this.setData({
ro,
cross:options?.cross,
statusColumnName
})
}

if(id){
// 如果上一级页面传递了id，获取改id数据信息
const   data=getApp().globalData.detailList


const url = wx.getStorageSync("baseURL") + "/"
const detailList = data
let  objtemp= {
detailList,
    'ro.piaobianhao':true,
        piaobianhao: data.piaobianhao ? data.piaobianhao  : this.getUUID(),
        bowuguanmingcheng: data.bowuguanmingcheng,
        jiage: data.jiage,
        jianzaoshijian: data.jianzaoshijian,
        diliweizhi: data.diliweizhi,
        zhandimianji: data.zhandimianji,
        fajueshijian: data.fajueshijian,
        zhuyaojiegou: data.zhuyaojiegou,
        wenwushuliang: data.wenwushuliang,
        wenwutedian: data.wenwutedian,
        yonghuzhanghao: data.yonghuzhanghao,
        yonghuxingming: data.yonghuxingming,
        goupiaoshijian:utils.getCurrentDate("yMDhms"),
}
this.setData(objtemp);

//ss读取
let c = this.data
this.setData({
});

}else {
this.setData({
    piaobianhao: this.getUUID(),
})
}



// ss读取
let sessionReadArr=[]
let yonghuzhanghao= getApp().globalData.userInfo.yonghuzhanghao
ro.yonghuzhanghao=true
this.setData({
        yonghuzhanghao,
})
sessionReadArr.push('yonghuzhanghao')
let yonghuxingming= getApp().globalData.userInfo.yonghuxingming
ro.yonghuxingming=true
this.setData({
        yonghuxingming,
})
sessionReadArr.push('yonghuxingming')

this.setData({
cross:options?.cross,
ro,
id,
sessionReadArr

})



},

getUUID () {
return new Date().getTime();
},
onUnload: function () {
console.log('页面被卸载，执行销毁操作');
},
onShow() {













this.setData({
    goupiaoshijian:utils.getCurrentDate("yMDhms")
})

},













































































































ongoupiaoshijianTap(){
this.setData({
showgoupiaoshijian: true,
})
},
goupiaoshijianTap(e) {
this.setData({
goupiaoshijian: e.detail.data
})

},






async submit() {
let that = this
var query = wx.createSelectorQuery();













if(this.data.goupiaoshijian?.includes("请选择") || this.data.goupiaoshijian==""){
wx.showToast({
icon: "none",
title: `购票时间不能为空`,
})
return
}

const baseURL = wx.getStorageSync('baseURL') + "/"
const regex = new RegExp(baseURL, "g");
const obj={
piaobianhao: this.data. piaobianhao,
bowuguanmingcheng: this.data. bowuguanmingcheng,
jiage: this.data. jiage,
jianzaoshijian: this.data. jianzaoshijian,
diliweizhi: this.data. diliweizhi,
zhandimianji: this.data. zhandimianji,
fajueshijian: this.data. fajueshijian,
zhuyaojiegou: this.data. zhuyaojiegou,
wenwushuliang: this.data. wenwushuliang,
wenwutedian: this.data. wenwutedian,
yonghuzhanghao: this.data. yonghuzhanghao,
yonghuxingming: this.data. yonghuxingming,
goupiaoshijian: this.data. goupiaoshijian,
}
const detailId= getApp().globalData.detailId
const tableName= `goupiaoxinxi`

//跨表计算判断
var obj2;
var  ruleForm=obj
obj2 = ruleForm
this.data.refid==""? ruleForm['refid']= getApp().globalData.detailId:""
ruleForm['userid']=getApp().globalData.userInfo.id
var userInfo=getApp().globalData.userInfo


const sessionReadArr=this.data.sessionReadArr
const phonePattern = /^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;
const mobilePattern = /^(?:\+?86)?1[3-9]\d{9}$/;
const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const idPattern = /^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[1-2]\d|3[0-1])\d{3}[\dxX]$/;
const urlPattern = /^(http|https):\/\/[\w\-]+(\.[\w\-]+)+[/#?]?.*$/;

























































































































//更新跨表属性
var crossuserid;
var crossrefid;
var crossoptnum;

if(this.data.cross) {
wx.setStorageSync('crossCleanType', true);
var statusColumnName = wx.getStorageSync('statusColumnName');
var statusColumnValue = wx.getStorageSync('statusColumnValue');
if (statusColumnName != '') {
obj2 = wx.getStorageSync('crossObj');
if (!statusColumnName.startsWith("[")) {
for (var o in obj2) {
if (statusColumnName.includes(o)){
    obj2[o] = statusColumnValue;
}

}
var table = wx.getStorageSync('crossTable');
await update(table, obj2)
} else {

crossuserid =getApp().globalData.userInfo.id
crossrefid =  this.data.id
crossoptnum = wx.getStorageSync('statusColumnName');
crossoptnum = crossoptnum.replace(/\[/, "").replace(/\]/, "");
}
}
}
this.data.cross ? (crossrefid = this.data.id, crossuserid =this.data.userid) : ""

if(crossrefid && crossuserid) {
ruleForm['crossuserid'] = this.data.userid
ruleForm['crossrefid'] =this.data.id

this.setData({
ruleForm
})
let params = {
page: 1,
limit: 10,
crossuserid: crossuserid,
crossrefid: crossrefid,
}
const tips = wx.getStorageSync('tips')
let corssRes = await list(`goupiaoxinxi`, params)
crossoptnum = wx.getStorageSync('statusColumnName');
crossoptnum = crossoptnum.match(/\d+/g);
if (corssRes.data.total >= parseInt(crossoptnum)) {
wx.showToast({
icon: "none",
title: tips,
})
wx.removeStorageSync('crossCleanType');
return ;
}
else {


//跨表计算














if (ruleForm.id ) {
await update(`goupiaoxinxi`, ruleForm)
}
else {
await add(`goupiaoxinxi`, ruleForm)
}
}


}
else {


//跨表计算
if (ruleForm.id || this.data.editStatus) {
this.data.editStatus?ruleForm['id']= getApp().globalData.detailId:""
await update(`goupiaoxinxi`, ruleForm)
}
else {
await add(`goupiaoxinxi`, ruleForm)
}
}
getApp().globalData.editorContent=''
wx.showToast({
title: '提交成功',
icon: "none"
})
const preId = getApp().globalData.detailId

if(table){
let res = await detail(table, preId)
if(res.code==0){
getApp().globalData.detailList = res.data
}

}



wx.navigateBack({
delta: 1,
complete: () => {
// 触发事件通知，传递需要更新的数据
const pages = getCurrentPages();
if (pages.length >= 1) {
const prePage = pages[pages.length - 1];
prePage.onLoad(); //
}
}
})













},

onHide() {

},

/**
* 生命周期函数--监听页面卸载
*/
onUnload() {

},


/**
* 页面相关事件处理函数--监听用户下拉动作
*/
onPullDownRefresh() {

},

/**
* 页面上拉触底事件的处理函数
*/
onReachBottom() {

},

/**
* 用户点击右上角分享
*/
onShareAppMessage() {

}
})