def my_generator(n):
    my_list=[]
    for i in range(n):
        my_list.append(i)
    return my_list
    

my_list=my_generator(4)
# print(list(my_list))
for i in my_list:
    print(i)