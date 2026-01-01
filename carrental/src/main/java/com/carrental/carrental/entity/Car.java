package com.carrental.carrental.entity;


import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Car {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long Id;

   private   String carName;

   private  String carBrand;

   private Integer carPrice;

   private Integer manufactureYear;
   private String img;

    public Car() {}

    public Car(String carName, String carBrand, Integer carPrice, Integer manufactureYear) {
        this.carName = carName;
        this.carBrand = carBrand;
        this.carPrice = carPrice;
        this.manufactureYear = manufactureYear;
    }

    public Long getId() { return Id; }
    public String getCarName() { return carName; }
    public void setCarName(String carName) { this.carName = carName; }

    public String getCarBrand() { return carBrand; }
    public void setCarBrand(String carBrand) { this.carBrand = carBrand; }

    public Integer getCarPrice() { return carPrice; }
    public void setCarPrice(Integer carPrice) { this.carPrice = carPrice; }

    public Integer getManufactureYear() { return manufactureYear; }
    public void setManufactureYear(Integer manufactureYear) { this.manufactureYear = manufactureYear; }

    public String getImg() {return img;}
    public  void setImg(String img) { this.img=img;}
}
