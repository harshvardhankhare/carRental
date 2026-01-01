package com.carrental.carrental.Controller;

import com.carrental.carrental.DAO.CarDao;
import com.carrental.carrental.entity.Car;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/car")
@CrossOrigin("*")
public class CarController {

    @Autowired
    private  CarDao carDao;

    @PostMapping("/add")
    public String addCar(@RequestBody Car car){
        carDao.saveCar(car);
        return "Car Saved Successfully";
    }
    @GetMapping("/get")
    public List<Car> getCars(){
        return carDao.getAll();
    }

}
