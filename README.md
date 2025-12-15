# antd v6 formList + useWatch 最小复现

## Steps to reproduce
创建Form.List，并通过useWatch进行监听
添加2个元素，例如[1,2]
使用Form.List的remove删除第二个元素，此时监听值应该变为[1]
通过antd5版本remove后会变为监听值会变为[1]，antd6版本remove后监听值会先变为[1,undefined]再变为[1]

## What is expected?
useWatch监听值在remove后没有中间的状态，例如[1,2]在remove后直接变为[1]，而不是[1,undefined]

## What is actually happening?
useWatch监听值在remove后存在含undefined的中间态，例如[1,2]在remove后直接变为[1,undefined]再变为[1]
